import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('about');

  return (
    <div className="min-h-screen bg-dark text-white flex flex-col items-center">
      <header className="w-full py-6 flex justify-center">
        <motion.h1 
          className="text-3xl font-bold text-primary"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Smart Focus
        </motion.h1>
      </header>

      <main className="flex-1 w-full max-w-4xl px-4">
        <motion.div 
          className="bg-dark-lighter rounded-xl p-6 shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex border-b border-gray-700 mb-6">
            <button 
              className={`px-4 py-2 ${activeTab === 'about' ? 'text-primary border-b-2 border-primary' : 'text-gray-400'}`}
              onClick={() => setActiveTab('about')}
            >
              About
            </button>
            <button 
              className={`px-4 py-2 ${activeTab === 'features' ? 'text-primary border-b-2 border-primary' : 'text-gray-400'}`}
              onClick={() => setActiveTab('features')}
            >
              Features
            </button>
            <button 
              className={`px-4 py-2 ${activeTab === 'usage' ? 'text-primary border-b-2 border-primary' : 'text-gray-400'}`}
              onClick={() => setActiveTab('usage')}
            >
              How to Use
            </button>
          </div>

          {activeTab === 'about' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-xl font-semibold mb-4">About Smart Focus</h2>
              <p className="mb-4">
                Smart Focus is a Chrome Extension that leverages Chrome's built-in Gemini Nano AI model to help you process text on any webpage.
              </p>
              <p className="mb-4">
                Whether you need to summarize a long article, translate text to another language, or proofread your writing, Smart Focus makes it easy with just a few clicks.
              </p>
              <div className="bg-dark-light rounded-lg p-4 mt-6 flex items-center justify-between">
                <span>Powered by Chrome AI</span>
                <span className="text-xs px-2 py-1 bg-primary rounded-full">Gemini Nano</span>
              </div>
            </motion.div>
          )}

          {activeTab === 'features' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-xl font-semibold mb-4">Features</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <FeatureCard 
                  title="Summarize"
                  description="Quickly condense long articles or documents into concise summaries."
                  icon="📝"
                />
                <FeatureCard 
                  title="Translate"
                  description="Translate selected text into your preferred language instantly."
                  icon="🌐"
                />
                <FeatureCard 
                  title="Proofread"
                  description="Check your writing for grammar and spelling errors with AI assistance."
                  icon="✓"
                />
              </div>
              
              <div className="mt-6">
                <h3 className="font-medium mb-2">Powered by Chrome's Gemini Nano</h3>
                <p className="text-gray-300">
                  All processing happens directly in your browser using Chrome's built-in AI capabilities, ensuring privacy and speed.
                </p>
              </div>
            </motion.div>
          )}

          {activeTab === 'usage' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-xl font-semibold mb-4">How to Use</h2>
              
              <ol className="list-decimal pl-5 space-y-4 mb-6">
                <li>
                  <strong>Select text</strong> on any webpage that you want to process.
                </li>
                <li>
                  A small floating popup will appear near your selection with three options.
                </li>
                <li>
                  Click on <strong>Summarize</strong>, <strong>Translate</strong>, or <strong>Proofread</strong> based on what you need.
                </li>
                <li>
                  View the results in a clean, minimal popup window.
                </li>
              </ol>
              
              <div className="bg-dark-light rounded-lg p-4 mt-4">
                <p className="text-sm">
                  <strong>Tip:</strong> You can also right-click on selected text and use the context menu options.
                </p>
              </div>
            </motion.div>
          )}
        </motion.div>
      </main>

      <footer className="w-full py-4 text-center text-gray-400 text-sm">
        <p>Smart Focus &copy; 2023 | Powered by Chrome AI</p>
      </footer>
    </div>
  );
}

// Feature card component
function FeatureCard({ title, description, icon }) {
  return (
    <motion.div 
      className="bg-dark-light rounded-lg p-4 hover:bg-opacity-80 transition-colors"
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <div className="text-2xl mb-2">{icon}</div>
      <h3 className="font-medium mb-2">{title}</h3>
      <p className="text-sm text-gray-300">{description}</p>
    </motion.div>
  );
}

export default App;