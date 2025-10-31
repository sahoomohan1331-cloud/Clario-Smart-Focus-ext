# Smart Focus - Chrome Extension

A Chrome Extension powered by Chrome's built-in Gemini Nano AI model that helps users process text on any webpage with just a few clicks.

## Features

- **Text Selection Processing**: Select any text on a webpage and instantly access AI-powered tools
- **Summarize**: Quickly condense long articles or documents into concise summaries
- **Translate**: Translate selected text into your preferred language instantly
- **Proofread**: Check your writing for grammar and spelling errors with AI assistance
- **Modern UI**: Clean, dark-themed interface with smooth animations and transitions
- **Privacy-Focused**: All processing happens directly in your browser using Chrome's built-in AI

## Installation

1. Clone this repository or download the ZIP file
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" in the top-right corner
4. Click "Load unpacked" and select the `build` folder from this project
5. The Smart Focus extension should now be installed and ready to use

## Development

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Setup

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/smart-focus.git
   cd smart-focus
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm start
   ```

4. Build the extension:
   ```
   npm run build
   ```

5. Load the extension in Chrome:
   - Go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked" and select the `build` folder

## How to Use

1. Select text on any webpage
2. A small floating popup will appear with three options:
   - Summarize
   - Translate
   - Proofread
3. Click on your desired option
4. View the results in a clean, minimal popup window

## Technologies Used

- React.js
- Tailwind CSS
- Framer Motion (for animations)
- Chrome Extension APIs
- Chrome's Gemini Nano AI

## License

MIT

## Acknowledgements

- Powered by Chrome's Gemini Nano AI
- Created for the Chrome AI Challenge