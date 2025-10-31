// content.js - Content script for Smart Focus Chrome Extension
console.log("Smart Focus content script loaded");

// Create and inject the floating popup
function createFloatingPopup() {
  // Remove existing popup if any
  const existingPopup = document.getElementById('smart-focus-popup');
  if (existingPopup) {
    existingPopup.remove();
  }

  // Create popup container
  const popup = document.createElement('div');
  popup.id = 'smart-focus-popup';
  popup.className = 'smart-focus-popup';
  
  // Create buttons
  const summarizeBtn = createButton('summarize', 'Summarize');
  const translateBtn = createButton('translate', 'Translate');
  const proofreadBtn = createButton('proofread', 'Proofread');
  
  // Add Gemini Nano badge
  const nanoBadge = document.createElement('div');
  nanoBadge.className = 'nano-badge';
  nanoBadge.textContent = 'Powered by Chrome AI';
  
  // Append elements to popup
  popup.appendChild(summarizeBtn);
  popup.appendChild(translateBtn);
  popup.appendChild(proofreadBtn);
  popup.appendChild(nanoBadge);
  
  // Add popup to page
  document.body.appendChild(popup);
  
  return popup;
}

// Helper function to create buttons
function createButton(action, text) {
  const button = document.createElement('button');
  button.className = 'smart-focus-btn';
  button.dataset.action = action;
  button.textContent = text;
  
  // Add click event listener
  button.addEventListener('click', () => {
    const selectedText = window.getSelection().toString().trim();
    if (selectedText) {
      processText(action, selectedText);
    }
  });
  
  return button;
}

// Process text with Gemini Nano
function processText(action, text) {
  // Show loading state
  showResult('Loading...', action);
  
  // Send message to background script
  chrome.runtime.sendMessage(
    {
      action: action,
      text: text
    },
    (response) => {
      if (response && response.result) {
        showResult(response.result, action);
      } else {
        showResult('Error processing text. Please try again.', action);
      }
    }
  );
}

// Show result in popup
function showResult(result, action) {
  // Remove existing result popup if any
  const existingResult = document.getElementById('smart-focus-result');
  if (existingResult) {
    existingResult.remove();
  }
  
  // Create result container
  const resultPopup = document.createElement('div');
  resultPopup.id = 'smart-focus-result';
  resultPopup.className = 'smart-focus-result';
  
  // Add header with action name and icon
  const header = document.createElement('div');
  header.className = 'result-header';
  
  // Add icon based on action
  const iconSpan = document.createElement('span');
  iconSpan.className = 'action-icon';
  switch(action) {
    case 'summarize':
      iconSpan.innerHTML = '📝';
      break;
    case 'translate':
      iconSpan.innerHTML = '🌐';
      break;
    case 'proofread':
      iconSpan.innerHTML = '✓';
      break;
    default:
      iconSpan.innerHTML = '🔍';
  }
  
  const titleSpan = document.createElement('span');
  titleSpan.textContent = action.charAt(0).toUpperCase() + action.slice(1);
  
  // Add close button
  const closeBtn = document.createElement('button');
  closeBtn.className = 'close-btn';
  closeBtn.textContent = '×';
  closeBtn.addEventListener('click', () => {
    resultPopup.classList.add('fade-out');
    setTimeout(() => {
      resultPopup.remove();
    }, 300);
  });
  
  // Add copy button
  const copyBtn = document.createElement('button');
  copyBtn.className = 'copy-btn';
  copyBtn.textContent = 'Copy';
  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(result).then(() => {
      copyBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyBtn.textContent = 'Copy';
      }, 2000);
    });
  });
  
  // Add result content
  const content = document.createElement('div');
  content.className = 'result-content';
  
  // Format the result with proper paragraphs
  if (result === 'Loading...') {
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'loading-indicator';
    
    const spinner = document.createElement('div');
    spinner.className = 'spinner';
    
    const loadingText = document.createElement('span');
    loadingText.textContent = 'Processing with Chrome AI...';
    
    loadingDiv.appendChild(spinner);
    loadingDiv.appendChild(loadingText);
    content.appendChild(loadingDiv);
  } else {
    // Split by paragraphs and create proper paragraph elements
    const paragraphs = result.split('\n').filter(p => p.trim() !== '');
    paragraphs.forEach(paragraph => {
      const p = document.createElement('p');
      p.textContent = paragraph;
      content.appendChild(p);
    });
  }
  
  // Add action buttons container
  const actionButtons = document.createElement('div');
  actionButtons.className = 'action-buttons';
  actionButtons.appendChild(copyBtn);
  
  // Add Gemini Nano badge
  const nanoBadge = document.createElement('div');
  nanoBadge.className = 'nano-badge';
  nanoBadge.textContent = 'Powered by Chrome AI';
  
  // Append elements to result popup
  header.appendChild(iconSpan);
  header.appendChild(titleSpan);
  header.appendChild(closeBtn);
  resultPopup.appendChild(header);
  resultPopup.appendChild(content);
  resultPopup.appendChild(actionButtons);
  resultPopup.appendChild(nanoBadge);
  
  // Add result popup to page
  document.body.appendChild(resultPopup);
  
  // Add animation class
  setTimeout(() => {
    resultPopup.classList.add('show');
  }, 10);
}

// Listen for text selection
document.addEventListener('mouseup', (event) => {
  const selectedText = window.getSelection().toString().trim();
  
  // Remove popup if no text is selected
  const popup = document.getElementById('smart-focus-popup');
  if (!selectedText && popup) {
    popup.remove();
    return;
  }
  
  // Show popup if text is selected
  if (selectedText) {
    const popup = createFloatingPopup();
    
    // Position popup near selection
    const selection = window.getSelection();
    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    
    popup.style.top = `${window.scrollY + rect.bottom + 10}px`;
    popup.style.left = `${window.scrollX + rect.left}px`;
    
    // Add animation class
    setTimeout(() => {
      popup.classList.add('show');
    }, 10);
  }
});

// Create a console output display
function createConsoleDisplay() {
  // Remove existing console display if any
  const existingConsole = document.getElementById('smart-focus-console');
  if (existingConsole) {
    existingConsole.remove();
  }
  
  // Create console container
  const consoleDisplay = document.createElement('div');
  consoleDisplay.id = 'smart-focus-console';
  consoleDisplay.style.position = 'fixed';
  consoleDisplay.style.bottom = '20px';
  consoleDisplay.style.right = '20px';
  consoleDisplay.style.width = '400px';
  consoleDisplay.style.maxHeight = '300px';
  consoleDisplay.style.backgroundColor = '#1e1e2e';
  consoleDisplay.style.color = '#ffffff';
  consoleDisplay.style.borderRadius = '8px';
  consoleDisplay.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
  consoleDisplay.style.zIndex = '2147483647';
  consoleDisplay.style.overflow = 'auto';
  consoleDisplay.style.padding = '10px';
  consoleDisplay.style.fontFamily = 'monospace';
  consoleDisplay.style.fontSize = '12px';
  consoleDisplay.style.display = 'block'; // Ensure visibility
  
  // Add header
  const header = document.createElement('div');
  header.textContent = 'Smart Focus Output';
  header.style.fontWeight = 'bold';
  header.style.borderBottom = '1px solid #3c3c57';
  header.style.paddingBottom = '5px';
  header.style.marginBottom = '5px';
  
  // Add close button
  const closeBtn = document.createElement('button');
  closeBtn.textContent = '×';
  closeBtn.style.position = 'absolute';
  closeBtn.style.top = '5px';
  closeBtn.style.right = '5px';
  closeBtn.style.background = 'none';
  closeBtn.style.border = 'none';
  closeBtn.style.color = '#ffffff';
  closeBtn.style.fontSize = '16px';
  closeBtn.style.cursor = 'pointer';
  closeBtn.addEventListener('click', () => {
    consoleDisplay.remove();
  });
  
  // Add content area
  const content = document.createElement('div');
  content.id = 'smart-focus-console-content';
  
  // Append elements
  header.appendChild(closeBtn);
  consoleDisplay.appendChild(header);
  consoleDisplay.appendChild(content);
  document.body.appendChild(consoleDisplay);
  
  return consoleDisplay;
}

// Add log to console display
function logToConsole(message, type = 'info') {
  let consoleDisplay = document.getElementById('smart-focus-console');
  if (!consoleDisplay) {
    consoleDisplay = createConsoleDisplay();
  }
  
  const content = document.getElementById('smart-focus-console-content');
  
  const logEntry = document.createElement('div');
  logEntry.style.marginBottom = '5px';
  logEntry.style.wordBreak = 'break-word';
  
  // Set color based on type
  switch(type) {
    case 'error':
      logEntry.style.color = '#ff5555';
      break;
    case 'success':
      logEntry.style.color = '#50fa7b';
      break;
    case 'warning':
      logEntry.style.color = '#ffb86c';
      break;
    default:
      logEntry.style.color = '#f8f8f2';
  }
  
  // Format timestamp
  const timestamp = new Date().toLocaleTimeString();
  logEntry.innerHTML = `<span style="color: #6272a4;">[${timestamp}]</span> ${message}`;
  
  content.appendChild(logEntry);
  content.scrollTop = content.scrollHeight;
}

// Override console methods to display on screen
const originalConsole = {
  log: console.log,
  error: console.error,
  warn: console.warn,
  info: console.info
};

console.log = function(...args) {
  originalConsole.log.apply(console, args);
  logToConsole(args.map(arg => typeof arg === 'object' ? JSON.stringify(arg) : arg).join(' '));
};

console.error = function(...args) {
  originalConsole.error.apply(console, args);
  logToConsole(args.map(arg => typeof arg === 'object' ? JSON.stringify(arg) : arg).join(' '), 'error');
};

console.warn = function(...args) {
  originalConsole.warn.apply(console, args);
  logToConsole(args.map(arg => typeof arg === 'object' ? JSON.stringify(arg) : arg).join(' '), 'warning');
};

console.info = function(...args) {
  originalConsole.info.apply(console, args);
  logToConsole(args.map(arg => typeof arg === 'object' ? JSON.stringify(arg) : arg).join(' '), 'info');
};

// Listen for messages from background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action && request.text) {
    console.log(`Processing ${request.action} for text: ${request.text.substring(0, 50)}...`);
    processText(request.action, request.text);
  }
  
  // Force show debug console on any message
  createConsoleDisplay();
  logToConsole("Smart Focus extension is active!", "success");
  
  return true;
});

// Auto-initialize debug console when content script loads
window.addEventListener('load', () => {
  setTimeout(() => {
    createConsoleDisplay();
    logToConsole("Smart Focus extension initialized!", "success");
    
    // Show a test result popup for demonstration
    showResult("This is a test result to demonstrate the popup functionality. You can now use the extension features: Summarize, Translate, and Proofread.", "summarize");
  }, 2000);
});