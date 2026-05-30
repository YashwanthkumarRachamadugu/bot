# Quick Start Guide

Get the chatbot widget running in your project in **5 minutes**.

## Prerequisites

- Node.js 16+ installed
- OpenAI API key (get one at https://platform.openai.com/api-keys)
- Existing React/Next.js project (or we'll create a demo)

## Option A: Add to Existing Next.js Project (2 minutes)

### 1. Copy Widget Files

```bash
# Copy the chatbot-widget folder into your project root
cp -r chatbot-widget your-project/
```

### 2. Install Dependencies

```bash
cd your-project
npm install axios cheerio openai
```

### 3. Copy API Routes

Copy the two API files to your Next.js project:

```bash
# If using app directory (Next.js 13+)
cp chatbot-widget/api/chat.ts app/api/chat/route.ts
cp chatbot-widget/api/scrape.ts app/api/scrape/route.ts

# If using pages directory (Next.js 12 and below)
cp chatbot-widget/api/chat.ts pages/api/chat.ts
cp chatbot-widget/api/scrape.ts pages/api/scrape.ts
```

### 4. Add Environment Variable

Create `.env.local`:

```env
OPENAI_API_KEY=sk-your-key-here
```

### 5. Use in Your Layout

In `app/layout.tsx` (or `pages/_app.tsx`):

```tsx
import { ChatbotWidget } from './chatbot-widget/src/index';
import './chatbot-widget/src/styles/chatbot.css';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <ChatbotWidget websiteUrl="https://your-website.com" />
      </body>
    </html>
  );
}
```

**Done!** Start your dev server and see the chatbot appear as a floating button at bottom-right. 🎉

---

## Option B: Create Demo Project

### 1. Clone and Setup

```bash
cd chatbot-widget
npm install
```

### 2. Set Environment

```bash
cp .env.example .env.local
# Edit .env.local and add your OPENAI_API_KEY
```

### 3. Run Demo

```bash
npm run dev
```

Visit `http://localhost:3000` and you'll see the widget in action!

---

## Quick Customization

### Change Position and Colors

```tsx
<ChatbotWidget
  websiteUrl="https://your-website.com"
  primaryColor="#ff6b6b"        // Custom red
  accentColor="#ff8787"
  position="bottom-left"        // Or: top-right, top-left
/>
```

### Use Different API URL

```tsx
<ChatbotWidget
  websiteUrl="https://your-website.com"
  apiBaseUrl="https://api.example.com"
/>
```

---

## Testing

### Test Chat API

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "What is your company about?",
    "history": [],
    "websiteUrl": "https://example.com"
  }'
```

### Test Scrape API

```bash
curl -X POST http://localhost:3000/api/scrape \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com"}'
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "Cannot find module" | Ensure paths in `tsconfig.json` are correct |
| API not responding | Check `OPENAI_API_KEY` is set in `.env.local` |
| Styling not showing | Import CSS: `import './chatbot-widget/src/styles/chatbot.css'` |
| Chat doesn't appear | Open browser DevTools console to check for errors |

---

## Next Steps

- Read [README.md](./README.md) for full documentation
- Check [INTEGRATION_EXAMPLES.md](./INTEGRATION_EXAMPLES.md) for more setup options
- Customize styling in `src/styles/chatbot.css`
- Modify system prompt in `api/chat.ts`

---

**That's it! You're ready to go.** 🚀

For help, see the full docs or check the examples folder.
