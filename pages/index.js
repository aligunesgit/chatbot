import Head from 'next/head';
import Chatbot from '../components/Chatbot';

export default function Home() {
  return (
    <div>
      <Head>
        <title>Shopify RAG Chatbot Demo</title>
        <meta name="description" content="RAG-powered ecommerce chatbot" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main style={{ 
        minHeight: '100vh', 
        padding: '50px', 
        fontFamily: 'system-ui, -apple-system, sans-serif',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}>
        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          background: 'white',
          padding: '40px',
          borderRadius: '16px',
          boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
        }}>
          <h1 style={{ marginBottom: '20px', color: '#2d3748' }}>
            🛍️ Shopify RAG Chatbot
          </h1>
          <p style={{ color: '#4a5568', lineHeight: '1.6', marginBottom: '20px' }}>
            This is a demo page to test your chatbot. 
            Click the chat button in the bottom right corner to start chatting.
          </p>
          
          <div style={{ 
            background: '#f7fafc', 
            padding: '20px', 
            borderRadius: '8px',
            marginBottom: '20px'
          }}>
            <h2 style={{ fontSize: '18px', marginBottom: '15px', color: '#2d3748' }}>
              ✅ Setup Complete!
            </h2>
            <ul style={{ color: '#4a5568', lineHeight: '1.8' }}>
              <li>✓ Next.js project ready</li>
              <li>✓ OpenAI integration configured</li>
              <li>✓ Chatbot UI created</li>
              <li>✓ Shopify widget code ready</li>
            </ul>
          </div>

          <div style={{ 
            background: '#fff5f5', 
            padding: '20px', 
            borderRadius: '8px',
            border: '1px solid #feb2b2'
          }}>
            <h3 style={{ fontSize: '16px', marginBottom: '10px', color: '#c53030' }}>
              ⚠️ Next Steps
            </h3>
            <p style={{ color: '#742a2a', lineHeight: '1.6', margin: 0 }}>
              Read the README.md file to complete OpenAI Assistant setup 
              and configure environment variables.
            </p>
          </div>
        </div>
      </main>

      <Chatbot />
    </div>
  );
}
