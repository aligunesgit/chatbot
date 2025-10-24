import Head from 'next/head';
import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default function FullPageChat() {
  const [mounted, setMounted] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [threadId, setThreadId] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = inputMessage.trim();
    setInputMessage('');
    
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage,
          threadId: threadId,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      if (data.threadId) {
        setThreadId(data.threadId);
      }

      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: data.response },
      ]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: '❌ Sorry, something went wrong. Please try again.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  if (!mounted) {
    return (
      <div style={{ 
        width: '100vw', 
        height: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: '#f8f9fa'
      }}>
        <div style={{ color: '#666', fontSize: '20px' }}>Loading...</div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>FLANEUR</title>
        <meta name="description" content="Shopping Assistant" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="grok-container">
        {/* Header with Logo */}
        <div className="grok-header">
          <div className="grok-logo">
            <span className="logo-icon">🛍️</span>
            <span className="logo-text">FLANEUR</span>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="grok-content">
          {/* Input at Top - Grok Style */}
          <div className="grok-input-section">
            <div className="input-container">
              <textarea
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything..."
                className="grok-input"
                rows="1"
                disabled={isLoading}
                autoFocus
              />
              <button
                onClick={sendMessage}
                className="grok-send-btn"
                disabled={isLoading || !inputMessage.trim()}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M2.5 10L17.5 2.5L10 17.5L8.75 11.25L2.5 10Z" fill="currentColor"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="grok-messages">
            {messages.length === 0 ? (
              <div className="grok-welcome">
                <h1>Hello!</h1>
                <p>I'm your FLANEUR shopping assistant. Ask me anything about our products.</p>
              </div>
            ) : (
              <div className="messages-list">
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`grok-message ${msg.role === 'user' ? 'user' : 'assistant'}`}
                  >
                    <div className="message-content">
                      {msg.role === 'assistant' ? (
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {msg.content}
                        </ReactMarkdown>
                      ) : (
                        msg.content
                      )}
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="grok-message assistant">
                    <div className="message-content typing">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
