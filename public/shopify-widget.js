/**
 * Shopify RAG Chatbot Widget
 * This script loads the chatbot on your Shopify store
 * 
 * Installation: Add this script to your theme.liquid file before </body>
 */

(function() {
  'use strict';
  
  // Configuration - CHANGE THIS TO YOUR VERCEL DEPLOYMENT URL
  const CHATBOT_URL = 'https://your-chatbot.vercel.app';
  
  // Create container for the chatbot
  const chatbotContainer = document.createElement('div');
  chatbotContainer.id = 'shopify-chatbot-root';
  document.body.appendChild(chatbotContainer);
  
  // Load CSS
  const loadCSS = () => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `${CHATBOT_URL}/styles/chatbot.css`;
    document.head.appendChild(link);
  };
  
  // Load React and ReactDOM from CDN
  const loadReact = () => {
    return new Promise((resolve, reject) => {
      if (window.React && window.ReactDOM) {
        resolve();
        return;
      }
      
      const reactScript = document.createElement('script');
      reactScript.src = 'https://unpkg.com/react@18/umd/react.production.min.js';
      reactScript.crossOrigin = 'anonymous';
      
      const reactDOMScript = document.createElement('script');
      reactDOMScript.src = 'https://unpkg.com/react-dom@18/umd/react-dom.production.min.js';
      reactDOMScript.crossOrigin = 'anonymous';
      
      reactScript.onload = () => {
        reactDOMScript.onload = resolve;
        reactDOMScript.onerror = reject;
        document.head.appendChild(reactDOMScript);
      };
      
      reactScript.onerror = reject;
      document.head.appendChild(reactScript);
    });
  };
  
  // Load chatbot component
  const loadChatbot = async () => {
    try {
      // Load React
      await loadReact();
      
      // Load CSS
      loadCSS();
      
      // Fetch chatbot component code
      const response = await fetch(`${CHATBOT_URL}/api/chatbot-component`);
      const componentCode = await response.text();
      
      // Create a function from the component code
      const ComponentFunc = new Function('React', componentCode + '; return Chatbot;');
      const Chatbot = ComponentFunc(window.React);
      
      // Render the chatbot
      const root = ReactDOM.createRoot(chatbotContainer);
      root.render(React.createElement(Chatbot));
      
      console.log('✅ Shopify chatbot loaded successfully');
    } catch (error) {
      console.error('❌ Failed to load chatbot:', error);
    }
  };
  
  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadChatbot);
  } else {
    loadChatbot();
  }
})();
