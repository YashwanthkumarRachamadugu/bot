# Chatbot Widget

A self-contained, modular AI chatbot widget that can be dropped into any existing web project. The widget appears as a floating action button (FAB) at the bottom-right corner and expands into a modern chat overlay.

## Features

✨ **Key Features:**
- 🎯 **Floating Action Button**: Clean, round, animated button at screen corner
- 💬 **Modern Chat Overlay**: Elegant chat interface that doesn't disrupt page layout
- 🌐 **Website Context Scraping**: Automatically scrapes website content to provide context
- 🧠 **AI-Powered Responses**: Uses OpenAI GPT-4 to answer questions based on website content
- 💾 **Persistent Chat History**: LocalStorage-based conversation persistence
- 🎨 **Customizable Design**: Configurable colors and positioning
- 📱 **Responsive**: Works on desktop, tablet, and mobile
- ⚡ **Zero Dependencies Conflict**: Isolated styling and component structure

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Native CSS with Tailwind-compatible classes
- **Backend**: Next.js API Routes
- **AI/LLM**: OpenAI GPT-4 API
- **Web Scraping**: Cheerio + Axios
- **State Management**: React Hooks

## Installation

### Step 1: Copy the Widget Folder

```bash
# Copy the chatbot-widget folder to your project
cp -r chatbot-widget /path/to/your/project/
```

### Step 2: Install Dependencies

```bash
cd your-project
npm install

# Add required dependencies if not already present
npm install axios cheerio openai ai
```

### Step 3: Set Environment Variables

Create a `.env.local` file in your project root:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

Get your OpenAI API key from: https://platform.openai.com/api-keys

### Step 4: Update package.json

If using Next.js, add the chatbot widget dependencies to your package.json:

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "axios": "^1.6.0",
    "cheerio": "^1.0.0-rc.12",
    "openai": "^4.28.0",
    "ai": "^2.2.0"
  }
}
```

## Usage

### For Next.js Projects

**1. Copy API routes** from `chatbot-widget/api/` to your `pages/api/` or `app/api/` directory:

```
your-project/
├── app/
│   ├── api/
│   │   ├── chat/
│   │   │   └── route.ts        # Copy from chatbot-widget/api/chat.ts
│   │   └── scrape/
│   │       └── route.ts        # Copy from chatbot-widget/api/scrape.ts
│   └── layout.tsx
├── node_modules/
├── chatbot-widget/             # Your chatbot widget folder
└── package.json
```

**2. Import and use in your root layout or page:**

```tsx
// app/layout.tsx or app/page.tsx
import { ChatbotWidget } from '@/chatbot-widget/src/index';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        
        {/* Add the chatbot widget */}
        <ChatbotWidget 
          websiteUrl="https://your-website.com"
          primaryColor="#667eea"
          accentColor="#764ba2"
          position="bottom-right"
        />
      </body>
    </html>
  );
}
```

### For React SPA Projects (Vite, Create React App)

**1. Set up a backend API server** (Node.js/Express):

```javascript
// server.js (Node.js backend)
import express from 'express';
import axios from 'axios';
import * as cheerio from 'cheerio';
import { OpenAI } from 'openai';

const app = express();
app.use(express.json());

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Copy the handlers from chatbot-widget/api/chat.ts and api/scrape.ts
// Create POST /api/chat and POST /api/scrape endpoints

app.listen(3001, () => console.log('API server running on port 3001'));
```

**2. Update the API base URL in the widget config:**

```tsx
// src/App.tsx
import { ChatbotWidget } from './chatbot-widget/src/index';

function App() {
  return (
    <div>
      {/* Your app content */}
      
      <ChatbotWidget
        websiteUrl="https://your-website.com"
        apiBaseUrl="http://localhost:3001/api"  // Point to your backend
        primaryColor="#667eea"
      />
    </div>
  );
}

export default App;
```

### For HTML/Static Sites

**1. Build the widget as a standalone bundle:**

Use a bundler like Webpack or Vite to create a UMD bundle.

**2. Embed via script tag:**

```html
<!DOCTYPE html>
<html>
<head>
  <title>My Website</title>
</head>
<body>
  <div id="app"></div>
  
  <!-- Include the chatbot widget -->
  <script src="/chatbot-widget.umd.js"></script>
  <script>
    ChatbotWidget.init({
      websiteUrl: 'https://your-website.com',
      apiBaseUrl: 'https://your-api.com/api'
    });
  </script>
</body>
</html>
```

## Configuration Options

```tsx
interface ChatbotConfig {
  websiteUrl: string;           // REQUIRED: URL of the website to scrape
  primaryColor?: string;        // HEX color for primary UI elements
  accentColor?: string;         // HEX color for gradient accent
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';  // FAB position
  apiBaseUrl?: string;          // Custom API base URL (default: /api)
  enableOfflineMode?: boolean;  // Future: offline mode support
}
```

## Folder Structure

```
chatbot-widget/
├── src/
│   ├── components/
│   │   ├── ChatbotWidget.tsx      # Main component
│   │   ├── FloatingButton.tsx     # FAB button
│   │   ├── ChatOverlay.tsx        # Chat overlay window
│   │   ├── Message.tsx            # Message bubble component
│   │   └── MessageInput.tsx       # Input field with send button
│   ├── hooks/
│   │   ├── useChatHistory.ts      # LocalStorage chat persistence
│   │   └── useChat.ts             # Chat API interaction
│   ├── services/
│   │   ├── chatService.ts         # Chat API client
│   │   └── scrapeService.ts       # Scrape API client
│   ├── types/
│   │   └── index.ts               # TypeScript interfaces
│   ├── styles/
│   │   └── chatbot.css            # All styling
│   └── index.ts                   # Main export
├── api/
│   ├── chat.ts                    # Chat API route handler
│   └── scrape.ts                  # Website scraping handler
├── package.json
├── tsconfig.json
└── README.md
```

## API Reference

### POST /api/chat

Sends a user message and returns an AI response.

**Request:**
```json
{
  "message": "What is your return policy?",
  "history": [
    { "role": "user", "content": "Hello", "timestamp": 1234567890 },
    { "role": "assistant", "content": "Hi there!", "timestamp": 1234567891 }
  ],
  "websiteUrl": "https://example.com"
}
```

**Response:**
```json
{
  "message": "Our return policy allows 30 days for returns...",
  "sources": ["https://example.com"]
}
```

### POST /api/scrape

Scrapes and extracts content from a website.

**Request:**
```json
{
  "url": "https://example.com"
}
```

**Response:**
```json
{
  "context": "Company information... Product details... Contact info...",
  "url": "https://example.com",
  "title": "Example Company",
  "wordCount": 5234
}
```

## Customization

### Styling

All styles are in `src/styles/chatbot.css`. You can customize:

- Colors: Modify the gradient colors in `.chatbot-fab` and `.chatbot-header`
- Sizes: Adjust `width`, `height`, `max-width` values
- Animations: Modify `@keyframes` animations
- Positioning: Use CSS class variants like `.chatbot-fab.top-left`

### System Prompt

Edit the system prompt in `api/chat.ts` to customize the chatbot's behavior:

```typescript
const systemPrompt = `You are a helpful chatbot for ${websiteUrl}...`;
```

### Chat History Storage

To use a different storage backend (e.g., database), modify `src/hooks/useChatHistory.ts`:

```typescript
// Replace localStorage with your own implementation
const stored = await fetch('/api/chat-history');
```

## Troubleshooting

### "OpenAI API key not configured"

Ensure `OPENAI_API_KEY` is set in your `.env.local` file:
```bash
OPENAI_API_KEY=sk-...
```

### Chat doesn't respond or times out

1. Check API route is accessible: Visit `http://localhost:3000/api/chat`
2. Verify OpenAI API key is valid
3. Check website is scrapable (not behind authentication)
4. Check browser console for CORS issues

### Styling conflicts with existing styles

The widget uses isolated class names prefixed with `chatbot-`. If conflicts occur:
1. Move chatbot CSS to load after your styles
2. Use CSS modules for scope isolation
3. Increase specificity of chatbot CSS classes

### Chat history not persisting

1. Check browser allows localStorage: `localStorage.getItem('test')`
2. Ensure `useChatHistory` hook is properly initialized
3. Check for browser privacy mode which restricts localStorage

## Performance Optimization

### Caching

The widget caches scraped content for 1 hour. To adjust:

```typescript
// src/services/scrapeService.ts
if (Date.now() - cached.metadata.scrapedAt < 3600000) {  // 1 hour in ms
  return cached;
}
```

### Token Optimization

To reduce OpenAI API costs, use a smaller model or add context limits in `api/chat.ts`:

```typescript
const response = await openai.chat.completions.create({
  model: 'gpt-3.5-turbo',  // Cheaper model
  max_tokens: 300,         // Limit response length
  temperature: 0.7,
});
```

## Security Considerations

1. **API Key**: Never expose `OPENAI_API_KEY` to frontend. Keep it server-side only.
2. **Content Filtering**: Add content moderation for scraped website content
3. **Rate Limiting**: Implement rate limiting on chat and scrape endpoints
4. **CORS**: Configure CORS properly in your API routes

```typescript
// In your API route
res.setHeader('Access-Control-Allow-Origin', 'https://your-domain.com');
```

## Deployment

### Next.js (Vercel)

```bash
# Deploy with Vercel
vercel deploy

# Ensure env variables are set
vercel env add OPENAI_API_KEY
```

### Docker

```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

ENV NODE_ENV=production
CMD ["npm", "start"]
```

## Future Enhancements

- [ ] Vector embeddings for semantic search
- [ ] Support for custom API models
- [ ] Offline mode with service workers
- [ ] Message export/download
- [ ] Attachment support (images, files)
- [ ] Multi-language support
- [ ] Analytics and conversation insights
- [ ] Admin dashboard for managing conversations

## License

MIT

## Support

For issues, feature requests, or questions:
1. Check existing issues on GitHub
2. Create a detailed bug report
3. Include reproduction steps and environment info

---

**Happy chatting! 🚀**
