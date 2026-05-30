# Integration Examples

This folder contains example implementations showing how to integrate the chatbot widget into different project types.

## Next.js App Router (Recommended)

### File Structure
```
your-project/
├── app/
│   ├── api/
│   │   ├── chat/
│   │   │   └── route.ts          # Copy from chatbot-widget/api/chat.ts
│   │   └── scrape/
│   │       └── route.ts          # Copy from chatbot-widget/api/scrape.ts
│   ├── layout.tsx                # Your root layout
│   └── page.tsx
├── chatbot-widget/               # The widget folder
└── package.json
```

### app/layout.tsx
```tsx
import { ChatbotWidget } from '@/chatbot-widget/src/index';
import '@/chatbot-widget/src/styles/chatbot.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        
        {/* Add chatbot widget to root layout */}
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

### API Routes (Copy from chatbot-widget/api/)

#### app/api/chat/route.ts
Copy content from `chatbot-widget/api/chat.ts` and ensure it exports a `POST` function.

#### app/api/scrape/route.ts
Copy content from `chatbot-widget/api/scrape.ts` and ensure it exports a `POST` function.

---

## React SPA (Vite/Create React App)

### File Structure
```
my-react-app/
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── chatbot-widget/    # Copied widget folder
├── server.js          # Backend API (Express)
└── package.json
```

### src/App.tsx
```tsx
import React from 'react';
import { ChatbotWidget } from './chatbot-widget/src/index';
import './chatbot-widget/src/styles/chatbot.css';

function App() {
  return (
    <div>
      {/* Your existing app content */}
      <header>
        <h1>Welcome to My App</h1>
      </header>
      
      <main>
        {/* Your pages */}
      </main>

      {/* Add chatbot widget */}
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

### Backend Server (server.js)
```javascript
import express from 'express';
import cors from 'cors';
import axios from 'axios';
import * as cheerio from 'cheerio';
import { OpenAI } from 'openai';

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Copy the POST handler from chatbot-widget/api/chat.ts
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history, websiteUrl } = req.body;
    
    // [Paste chat handler code here]
    
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Copy the POST handler from chatbot-widget/api/scrape.ts
app.post('/api/scrape', async (req, res) => {
  try {
    const { url } = req.body;
    
    // [Paste scrape handler code here]
    
  } catch (error) {
    res.status(500).json({ error: 'Failed to scrape' });
  }
});

app.listen(3001, () => {
  console.log('Backend API running on http://localhost:3001');
});
```

### package.json
```json
{
  "name": "my-react-app",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "server": "node server.js"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "axios": "^1.6.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.0.0",
    "vite": "^4.4.0"
  }
}
```

---

## Static HTML Site

### Option 1: Embed with iframe

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Website</title>
</head>
<body>
  <header>
    <h1>Welcome</h1>
  </header>

  <main>
    <!-- Your content -->
  </main>

  <!-- Embed chatbot widget -->
  <iframe
    id="chatbot-widget"
    src="https://your-chatbot-app.com"
    style="
      position: fixed;
      bottom: 20px;
      right: 20px;
      border: none;
      width: auto;
      height: auto;
      z-index: 9999;
    "
  ></iframe>
</body>
</html>
```

### Option 2: Use as Standalone Service

1. Deploy the chatbot widget as a separate Next.js app
2. Embed via script tag pointing to your deployed widget

```html
<!DOCTYPE html>
<html>
<body>
  <h1>My Website</h1>
  
  <!-- Load chatbot widget from CDN or hosted service -->
  <script>
    (function() {
      const script = document.createElement('script');
      script.src = 'https://your-chatbot-widget.com/widget.js';
      script.async = true;
      script.onload = function() {
        window.ChatbotWidget.init({
          websiteUrl: 'https://your-website.com',
          apiBaseUrl: 'https://your-chatbot-widget.com/api'
        });
      };
      document.head.appendChild(script);
    })();
  </script>
</body>
</html>
```

---

## Configuration Examples

### Custom Colors and Styling
```tsx
<ChatbotWidget
  websiteUrl="https://example.com"
  primaryColor="#1e40af"      // Dark blue
  accentColor="#3b82f6"       // Light blue
  position="bottom-left"       // Change position
/>
```

### With API Base URL Override
```tsx
<ChatbotWidget
  websiteUrl="https://example.com"
  apiBaseUrl="https://api.example.com/chatbot"
/>
```

### Different Positions
```tsx
{/* Bottom Right (default) */}
<ChatbotWidget websiteUrl="..." position="bottom-right" />

{/* Bottom Left */}
<ChatbotWidget websiteUrl="..." position="bottom-left" />

{/* Top Right */}
<ChatbotWidget websiteUrl="..." position="top-right" />

{/* Top Left */}
<ChatbotWidget websiteUrl="..." position="top-left" />
```

---

## Environment Setup

### For All Projects

Create a `.env.local` or `.env` file:

```env
# Required
OPENAI_API_KEY=sk-your-key-here

# Optional
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000/api
NODE_ENV=development
```

---

## Troubleshooting Integration

### Issue: "Cannot find module '@/chatbot-widget'"

**Solution**: Ensure `tsconfig.json` has the correct path alias:
```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

### Issue: CSS not loading

**Solution**: Ensure styles are imported:
```tsx
import '@/chatbot-widget/src/styles/chatbot.css';
```

### Issue: API routes not working

**Solution**: 
1. Verify route file naming (must be `route.ts` in Next.js 13+)
2. Check API endpoint is accessible: `curl http://localhost:3000/api/chat`
3. Verify environment variables are loaded: `console.log(process.env.OPENAI_API_KEY)`

---

For more detailed information, see the main [README.md](../README.md).
