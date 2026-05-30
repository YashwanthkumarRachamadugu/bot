# FAQ & Troubleshooting Guide

Common questions and solutions for the chatbot widget.

## Frequently Asked Questions

### General

**Q: Can I use this widget with non-Next.js projects?**

A: Yes! The widget is framework-agnostic. For non-Next.js projects, you need to:
1. Set up your own backend API server (Express, FastAPI, etc.)
2. Implement the `/api/chat` and `/api/scrape` endpoints
3. Point the widget to your API with `apiBaseUrl` prop

See [INTEGRATION_EXAMPLES.md](./INTEGRATION_EXAMPLES.md#react-spa-viteacreate-react-app) for details.

**Q: Is the widget free to use?**

A: The widget itself is free (MIT license), but you pay for:
- OpenAI API usage (~$0.0005 per 1K tokens with GPT-3.5-turbo)
- Server hosting costs
- Bandwidth costs

**Q: Can I customize the widget styling?**

A: Absolutely! Edit `src/styles/chatbot.css` to customize colors, sizes, animations, and layout. All classes are prefixed with `chatbot-` to avoid conflicts.

**Q: Does the widget support multiple languages?**

A: Currently, no built-in i18n, but you can:
1. Modify the system prompt to respond in specific languages
2. Translate UI strings in component files
3. Use i18next or similar library for full i18n support

**Q: How many websites can one widget instance handle?**

A: Each widget instance handles one website (via `websiteUrl` prop). To handle multiple websites, create multiple widget instances with different URLs.

---

## Installation & Setup Issues

### "npm install fails with dependency conflicts"

**Symptoms**: `peer dependency not met` or version conflicts

**Solution**:
```bash
# Use npm legacy peer deps flag
npm install --legacy-peer-deps

# Or upgrade all packages
npm install --save-dev --force
```

### "Cannot find module '@/chatbot-widget'"

**Symptoms**: TypeScript/import error during build

**Solution**:
1. Check `tsconfig.json` has correct path aliases:
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

2. Verify folder exists at correct location
3. Try restarting TypeScript server in your IDE

### "Module not found: Can't resolve 'cheerio'"

**Symptoms**: Build fails with cheerio import error

**Solution**:
```bash
npm install cheerio
# If using Next.js 13+, cheerio is a server-only dependency
npm install --save-dev cheerio
```

---

## API & Backend Issues

### "POST /api/chat returns 400 - Bad Request"

**Symptoms**: Empty or invalid response from chat API

**Cause**: Missing required fields in request

**Solution**:
Ensure request body includes:
```json
{
  "message": "user message",
  "history": [],
  "websiteUrl": "https://example.com"
}
```

### "OpenAI API key not configured"

**Symptoms**: 500 error with this message

**Solution**:
1. Create `.env.local` in project root
2. Add your OpenAI API key:
   ```env
   OPENAI_API_KEY=sk-your-actual-key-here
   ```
3. Restart dev server
4. Verify with: `console.log(process.env.OPENAI_API_KEY)` (should be defined)

**Note**: Never share your API key! Keep it secret.

### "Failed to scrape website"

**Symptoms**: Chat responds "I couldn't access your website content"

**Causes**:
1. Website is behind authentication
2. Website blocks automated scraping
3. Website uses heavy JavaScript rendering
4. URL is invalid or unreachable

**Solutions**:
- Test URL is accessible: `curl https://your-website.com`
- Try simpler website: `https://example.com`
- Check website's robots.txt for restrictions
- If JS-heavy, consider adding Puppeteer/Playwright

### "API timeout - took too long to respond"

**Symptoms**: "Timeout: 30000ms" error

**Cause**: OpenAI API is slow or website scraping takes too long

**Solutions**:
1. Reduce content scraping:
```typescript
// In api/scrape.ts
const MAX_CONTENT_LENGTH = 25000; // Reduce from 50000
```

2. Reduce response tokens:
```typescript
// In api/chat.ts
max_tokens: 300, // Reduce from 500
```

3. Use faster API model:
```typescript
model: 'gpt-3.5-turbo', // Instead of gpt-4
```

### "CORS error: No 'Access-Control-Allow-Origin' header"

**Symptoms**: Browser console shows CORS error

**Solution**:
If your API is on different domain, add CORS headers:

```typescript
// In Next.js API route
export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  
  // Your handler...
}
```

Or use Node.js `cors` package:
```typescript
import cors from 'cors';

const corsHandler = cors({
  origin: 'https://your-domain.com',
  methods: ['POST'],
});
```

---

## Frontend/UI Issues

### "Chat widget doesn't appear on page"

**Symptoms**: Floating button isn't visible

**Solutions**:
1. Verify component is imported and rendered:
```tsx
import { ChatbotWidget } from './chatbot-widget/src/index';

export default function App() {
  return (
    <div>
      <ChatbotWidget websiteUrl="https://example.com" />
    </div>
  );
}
```

2. Check CSS is imported:
```tsx
import './chatbot-widget/src/styles/chatbot.css';
```

3. Check z-index isn't blocked by other elements:
```css
/* Ensure nothing has higher z-index */
.my-modal { z-index: 9998; } /* Lower than 9999 */
```

4. Open DevTools and search for `.chatbot-fab` element

### "Styling is broken or missing"

**Symptoms**: Widget appears but looks unstyled

**Solutions**:
1. Ensure CSS is imported (see above)
2. Check for CSS conflicts:
```css
/* Check for * { all: revert; } or similar */
/* Add !important if needed */
.chatbot-fab {
  position: fixed !important;
}
```

3. Rebuild project: `npm run build`
4. Clear browser cache: Ctrl+Shift+Delete

### "Chat overlay closes immediately after opening"

**Symptoms**: Widget opens then closes unexpectedly

**Cause**: Usually state management issue

**Solution**:
Check for state conflicts in parent component. If using Zustand/Redux, ensure state doesn't conflict.

### "Scrolling in chat window is laggy"

**Symptoms**: Message scrolling feels janky

**Solution**:
Add `will-change` CSS optimization:
```css
/* In chatbot.css */
.chatbot-messages {
  will-change: transform;
  transform: translateZ(0);
}
```

---

## LocalStorage & Chat History

### "Chat history not persisting"

**Symptoms**: Conversation disappears after refresh

**Solutions**:
1. Check browser allows localStorage:
```javascript
// In browser console
try { localStorage.setItem('test', '1'); console.log('OK'); }
catch(e) { console.log('localStorage blocked'); }
```

2. Check you're not in private/incognito mode
3. Check browser storage isn't full
4. Verify `useChatHistory` hook is working:
```typescript
// Add console.log in useChatHistory.ts
console.log('Loading messages:', messages);
```

### "Storage quota exceeded"

**Symptoms**: Can't send messages, localStorage error

**Solution**:
```typescript
// In useChatHistory.ts, limit stored messages
const MAX_MESSAGES = 50; // Store only last 50 messages
if (messages.length > MAX_MESSAGES) {
  messages = messages.slice(-MAX_MESSAGES);
}
```

### "Chat history from different website is showing"

**Symptoms**: Old conversations appear for new website

**Cause**: `websiteUrl` changed but old cache loaded

**Solution**:
The widget already handles this - it checks `websiteUrl` matches. If issue persists:
```javascript
// Manually clear localStorage
localStorage.removeItem('chatbot_widget_chat_history');
```

---

## Performance Issues

### "Widget makes the page slower"

**Symptoms**: Page load time increased significantly

**Solutions**:
1. Lazy load the widget:
```tsx
import dynamic from 'next/dynamic';

const ChatbotWidget = dynamic(
  () => import('./chatbot-widget/src/components/ChatbotWidget'),
  { ssr: false }
);
```

2. Reduce scrape frequency - cache for longer:
```typescript
// In scrapeService.ts
if (Date.now() - cached.metadata.scrapedAt < 86400000) { // 24 hours
  return cached;
}
```

### "High API costs"

**Symptoms**: OpenAI bills increasing rapidly

**Solutions**:
1. Use cheaper model:
```typescript
model: 'gpt-3.5-turbo', // $0.0005 per 1K vs $0.03 for GPT-4
```

2. Reduce tokens:
```typescript
max_tokens: 200, // Shorter responses
```

3. Implement response caching:
```typescript
// Cache similar questions
const cache = new Map();
const cacheKey = hash(message);
if (cache.has(cacheKey)) return cache.get(cacheKey);
```

4. Rate limit user requests:
```typescript
const userLimits = new Map();
if (userLimits.get(userId)++ > 100) throw new Error('Rate limited');
```

---

## Security Questions

### "Is my API key safe?"

**Answer**: Only if you:
- ✅ Keep it in `.env` (not version control)
- ✅ Use server-side API routes (don't expose to frontend)
- ✅ Never log it or share it
- ✅ Rotate it regularly if compromised

Check for leaks:
```bash
git log -S "sk-" # Find commits with API keys
git rm --cached .env # Remove from history if found
```

### "Can users scrape my website for data?"

**Answer**: The widget scrapes your website to provide context for the AI. To prevent abuse:
1. Limit what content is scraped:
```typescript
// In api/scrape.ts
const MAX_CONTENT_LENGTH = 10000; // Smaller = less data
```

2. Add rate limiting to `/api/scrape`
3. Cache results so website isn't scraped repeatedly

### "Should I use this in production?"

**Answer**: Yes, but:
- Test thoroughly first
- Monitor API costs
- Set up error logging and alerts
- Have fallback if API fails
- Regular security audits

---

## Getting Help

### Debug Steps

1. **Check browser console**: `F12` → Console tab
2. **Check network requests**: DevTools → Network tab
3. **Check server logs**: `npm run dev` output or production logs
4. **Test API directly**:
   ```bash
   curl -X POST http://localhost:3000/api/chat \
     -H "Content-Type: application/json" \
     -d '{"message":"test","history":[],"websiteUrl":"https://example.com"}'
   ```

### Getting Support

1. Check this FAQ and README
2. Check [INTEGRATION_EXAMPLES.md](./INTEGRATION_EXAMPLES.md)
3. Review error logs and browser console
4. Create detailed bug report with:
   - Steps to reproduce
   - Expected vs actual behavior
   - Error messages and logs
   - Environment (OS, Node version, browser)

---

**Can't find your issue? Create a detailed bug report on GitHub!**
