# 🛍️ Shopify RAG Chatbot

AI-powered ecommerce chatbot for Shopify stores using OpenAI RAG (Retrieval Augmented Generation) technology.

## 🎯 Features

- ✅ **RAG-Powered**: Intelligent search over your product data
- ✅ **OpenAI Assistants API**: Advanced conversation capabilities
- ✅ **Modern UI**: Responsive and user-friendly interface
- ✅ **Easy Integration**: Add to Shopify with a single script
- ✅ **Conversation Memory**: Tracks chat history for better context

---

## 📋 Requirements

- Node.js 18+ 
- OpenAI API Key
- Vercel account (free tier works)
- Shopify Store (theme file access)

---

## 🚀 Setup Steps

### 1️⃣ Create OpenAI Assistant

This is the most important step! You need to create an Assistant and upload your product data.

#### a) Login to OpenAI Platform
1. Go to https://platform.openai.com
2. Create an API key in the API Keys section
3. Navigate to Assistants: https://platform.openai.com/assistants

#### b) Create New Assistant
1. Click **"Create Assistant"**
2. Configure with these settings:
```
   Name: Shopify Product Assistant
   Model: gpt-4-turbo-preview or gpt-4o
   Instructions: Use the system prompt below
```

#### c) System Prompt (Instructions)
```
You are a helpful assistant for an ecommerce store. Your role is to:

1. Provide information about products
2. Make product recommendations
3. Answer questions about prices, stock, and features
4. Communicate in a friendly and professional tone

Use the provided product data to give accurate information. If you don't know something, be honest about it.

Keep your responses concise and helpful. You can use emojis but don't overdo it.
```

#### d) Enable File Search
1. In the **Tools** section, enable **"File Search"**
2. This activates the RAG feature

#### e) Upload Product Data

**Export Products from Shopify:**

Option 1 - Manual Export:
1. Shopify Admin > Products > Export
2. Download as CSV
3. Convert CSV to JSON (use online tools)

Option 2 - Shopify API:
```bash
# products.json format:
{
  "products": [
    {
      "id": "123456",
      "title": "Product Name",
      "description": "Product description",
      "price": "99.99",
      "currency": "USD",
      "images": ["image-url"],
      "variants": [...],
      "tags": ["tag1", "tag2"],
      "availability": "in_stock"
    }
  ]
}
```

**Upload to OpenAI:**
1. In the Assistant page, click **"Add File"**
2. Upload your products.json file
3. The file will be added to the **Vector Store** automatically

#### f) Save Assistant ID
- Copy your assistant's ID (format: asst_xxxx)
- You'll need this for your `.env` file

---

### 2️⃣ Install Dependencies
```bash
# Make sure you're in the project directory
cd shopify-rag-chatbot

# Install dependencies
npm install
```

---

### 3️⃣ Configure Environment Variables

Create a `.env` file:
```bash
cp .env.example .env
```

Edit `.env` and add your keys:
```env
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxx
OPENAI_ASSISTANT_ID=asst_xxxxxxxxxxxxx
```

**Where to find:**
- **OPENAI_API_KEY**: https://platform.openai.com/api-keys
- **OPENAI_ASSISTANT_ID**: https://platform.openai.com/assistants (in assistant details)

---

### 4️⃣ Test Locally
```bash
# Start development server
npm run dev
```

Open browser: http://localhost:3000

You should see the chat button in the bottom right corner. Test it!

---

### 5️⃣ Deploy to Vercel

#### a) Create GitHub Repository
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/shopify-chatbot.git
git push -u origin main
```

#### b) Deploy on Vercel
1. Go to https://vercel.com
2. Click **"Import Project"** > Select your GitHub repo
3. Add **Environment Variables**:
   - `OPENAI_API_KEY`
   - `OPENAI_ASSISTANT_ID`
4. Click **Deploy**

After deployment, your URL will be: `https://your-project.vercel.app`

---

### 6️⃣ Integrate with Shopify

#### a) Update Widget Script URL

Open `public/shopify-widget.js` and edit this line:
```javascript
const CHATBOT_URL = 'https://your-project.vercel.app'; // Your Vercel URL
```

**Then redeploy to Vercel:**
```bash
git add .
git commit -m "Update chatbot URL"
git push
```

#### b) Add Script to Shopify

1. Shopify Admin > **Online Store** > **Themes**
2. On your active theme: **"Actions"** > **"Edit code"**
3. Open **Layout** > **theme.liquid**
4. Add this code **right before** the `</body>` tag:
```liquid
<!-- Shopify RAG Chatbot -->
<script src="https://your-project.vercel.app/shopify-widget.js" defer></script>
```

5. Click **Save**

#### c) Test It!

Visit your Shopify store's homepage. You should see the chat button in the bottom right!

---

## 🎨 Customization

### Change Colors

Edit `styles/chatbot.css` and change the gradient colors:
```css
background: linear-gradient(135deg, #YOUR_COLOR1 0%, #YOUR_COLOR2 100%);
```

### Change Welcome Message

Edit `components/Chatbot.jsx`:
```javascript
const [messages, setMessages] = useState([
  {
    role: 'assistant',
    content: 'Your custom welcome message!',
  },
]);
```

### Update System Prompt

Update Instructions in your OpenAI Assistant settings.

---

## 🔧 Troubleshooting

### "Assistant run failed" Error
- **Solution**: Verify Assistant ID is correct
- Check Environment Variables in Vercel dashboard

### Chatbot Not Showing
- **Solution**: 
  - Check browser console for errors
  - Verify URL in `shopify-widget.js` is correct
  - If CORS error, check `vercel.json` configuration

### Wrong Product Information
- **Solution**:
  - Update file in OpenAI Assistant
  - Ensure File Search is enabled
  - Verify JSON format is correct

### API Rate Limit Error
- **Solution**:
  - Check you have credits in OpenAI account
  - Check rate limits: https://platform.openai.com/account/rate-limits

---

## 💰 Costs

### OpenAI Pricing (January 2025)
- **GPT-4 Turbo**: ~$0.01/1K tokens (input) + ~$0.03/1K tokens (output)
- **File Search**: $0.10/GB/day
- **Example**: 1000 messages/day ≈ $5-10/month

### Vercel
- **Hobby Plan**: Free (100GB bandwidth)
- **Pro Plan**: $20/month (if needed)

---

## 📚 Resources

- [OpenAI Assistants API Docs](https://platform.openai.com/docs/assistants)
- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Deployment](https://vercel.com/docs)
- [Shopify Theme Development](https://shopify.dev/docs/themes)

---

## 🤝 Support

For questions:
1. Open GitHub Issues
2. OpenAI Community Forum
3. Vercel Discord

---

## 📝 License

MIT License - Free to use!

---

## ✨ Congratulations!

You now have an AI-powered ecommerce chatbot! ��

Your customers can ask questions about products 24/7, get recommendations, and enjoy a better shopping experience.

**Happy coding! 🚀**
