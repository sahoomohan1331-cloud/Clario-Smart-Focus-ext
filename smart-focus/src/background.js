// background.js - Service Worker for Smart Focus Chrome Extension

// Initialize context menu items when extension is installed
chrome.runtime.onInstalled.addListener(() => {
  // Create context menu items
  chrome.contextMenus.create({
    id: "smart-focus",
    title: "Smart Focus",
    contexts: ["selection"]
  });
  
  chrome.contextMenus.create({
    id: "summarize",
    title: "Summarize",
    parentId: "smart-focus",
    contexts: ["selection"]
  });
  
  chrome.contextMenus.create({
    id: "translate",
    title: "Translate",
    parentId: "smart-focus",
    contexts: ["selection"]
  });
  
  chrome.contextMenus.create({
    id: "proofread",
    title: "Proofread",
    parentId: "smart-focus",
    contexts: ["selection"]
  });
});

// Handle context menu clicks
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.selectionText) {
    const action = info.menuItemId;
    
    // Send message to content script with selected text and action
    chrome.tabs.sendMessage(tab.id, {
      action: action,
      text: info.selectionText
    });
  }
});

// Simple local fallbacks so the extension returns results without external AI
import { GoogleGenerativeAI } from "@google/generative-ai";

let geminiClient = null;
let cachedKey = null;
let cachedModel = 'gemini-1.5-flash';

function getClient(apiKey){
  if (!apiKey) return null;
  if (geminiClient && cachedKey === apiKey) return geminiClient;
  cachedKey = apiKey;
  geminiClient = new GoogleGenerativeAI(apiKey);
  return geminiClient;
}

function withNewlines(text){
  return text.replace(/\n{3,}/g, '\n\n').trim();
}
function simpleSummarize(text) {
  const maxLen = 400;
  const sentences = text
    .replace(/\s+/g, ' ')
    .split(/(?<=[.!?])\s+/)
    .filter(Boolean);
  let out = '';
  for (const s of sentences) {
    if ((out + ' ' + s).trim().length > maxLen) break;
    out = (out ? out + ' ' : '') + s;
  }
  if (!out) out = text.slice(0, maxLen) + (text.length > maxLen ? '…' : '');
  return `Summary:\n\n${out}`;
}

function simpleTranslate(text, targetLanguage = 'en') {
  // Placeholder: echo text with a label so UI works
  return `"${text.slice(0, 500)}"\n\n[Translated to ${targetLanguage} — demo placeholder]`;
}

function simpleProofread(text) {
  // Very light whitespace cleanup as a demo
  const cleaned = text.replace(/\s+/g, ' ').replace(/\s+([.,!?;:])/g, '$1').trim();
  return `Proofread:\n\n${cleaned}`;
}

// Listen for messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  try {
    const { action, text } = request || {};
    if (!action || !text) { sendResponse({ result: "Unsupported action or missing text." }); return; }

    chrome.storage.sync.get(["SMART_FOCUS_API_KEY","SMART_FOCUS_MODEL","SMART_FOCUS_TARGET_LANG"], async (res)=>{
      const apiKey = res.SMART_FOCUS_API_KEY;
      const modelName = res.SMART_FOCUS_MODEL || cachedModel || 'gemini-1.5-flash';
      const targetLang = request.targetLanguage || res.SMART_FOCUS_TARGET_LANG || 'en';

      // If no API key, use fallback
      if (!apiKey) {
        if (action === 'summarize') { sendResponse({ result: simpleSummarize(text) }); return; }
        if (action === 'translate') { sendResponse({ result: simpleTranslate(text, targetLang) }); return; }
        if (action === 'proofread') { sendResponse({ result: simpleProofread(text) }); return; }
        sendResponse({ result: "Unsupported action." });
        return;
      }

      try {
        const client = getClient(apiKey);
        const model = client.getGenerativeModel({ model: modelName });

        let prompt;
        if (action === 'summarize') {
          prompt = `Summarize the following text concisely with bullet points when suitable.\n\nTEXT:\n${text}`;
        } else if (action === 'translate') {
          prompt = `Translate the following text to ${targetLang}. Preserve meaning and tone.\n\nTEXT:\n${text}`;
        } else if (action === 'proofread') {
          prompt = `Proofread and lightly correct the following text. Return only the corrected text.\n\nTEXT:\n${text}`;
        } else {
          sendResponse({ result: "Unsupported action." });
          return;
        }

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const aiText = withNewlines(response.text());
        sendResponse({ result: aiText || "(No content returned)" });
      } catch (err) {
        // On any AI error, gracefully fallback
        if (action === 'summarize') { sendResponse({ result: simpleSummarize(text) }); return; }
        if (action === 'translate') { sendResponse({ result: simpleTranslate(text, targetLang) }); return; }
        if (action === 'proofread') { sendResponse({ result: simpleProofread(text) }); return; }
        sendResponse({ result: "An error occurred while processing the request." });
      }
    });
    return true; // keep message channel open for async
  } catch (e) {
    sendResponse({ result: "An error occurred while processing the request." });
  }
});