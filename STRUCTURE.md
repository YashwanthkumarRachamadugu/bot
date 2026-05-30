# Project Structure Overview

Complete reference of all files and their purposes in the chatbot widget.

## Directory Tree

```
chatbot-widget/
├── api/                              # Backend API routes
│   ├── chat.ts                       # Chat endpoint handler
│   └── scrape.ts                     # Website scraper endpoint
│
├── src/                              # Frontend source code
│   ├── components/                   # React components
│   │   ├── ChatbotWidget.tsx         # Main widget component (entry point)
│   │   ├── FloatingButton.tsx        # FAB button component
│   │   ├── ChatOverlay.tsx           # Chat overlay window
│   │   ├── Message.tsx               # Individual message bubble
│   │   └── MessageInput.tsx          # Text input and send button
│   │
│   ├── hooks/                        # Custom React hooks
│   │   ├── useChatHistory.ts         # LocalStorage chat persistence
│   │   └── useChat.ts                # Chat API interaction hook
│   │
│   ├── services/                     # API client services
│   │   ├── chatService.ts            # Chat API client
│   │   └── scrapeService.ts          # Scrape API client
│   │
│   ├── types/                        # TypeScript interfaces
│   │   └── index.ts                  # All type definitions
│   │
│   ├── styles/                       # Styling
│   │   └── chatbot.css               # Complete widget styling
│   │
│   └── index.ts                      # Main export file
│
├── .env.example                      # Example environment variables
├── .gitignore                        # Git ignore rules
├── next.config.js                    # Next.js configuration
├── tailwind.config.js                # Tailwind CSS configuration
├── tsconfig.json                     # TypeScript configuration
├── package.json                      # Dependencies and scripts
│
├── README.md                         # Complete documentation
├── QUICKSTART.md                     # 5-minute setup guide
├── INTEGRATION_EXAMPLES.md           # Integration patterns
├── DEPLOYMENT.md                     # Production deployment guide
└── FAQ.md                            # Troubleshooting guide
```

## File Descriptions

### Core Files

#### `src/index.ts`
**Purpose**: Main export file that exposes all public APIs

```typescript
export { ChatbotWidget, Message, MessageInput, FloatingButton, ChatOverlay };
export * from './types/index';
export * from './hooks/useChatHistory';
export * from './hooks/useChat';
export * from './services/chatService';
export * from './services/scrapeService';
```

**Usage**:
```typescript
import { ChatbotWidget } from 'chatbot-widget/src/index';
```

---

### Components

#### `components/ChatbotWidget.tsx` (Main Component)
**Purpose**: Root component that ties everything together

**Props**:
- `websiteUrl` (required): Website URL to scrape and use as context
- `primaryColor` (optional): HEX color for UI elements
- `accentColor` (optional): Secondary color for gradients
- `position` (optional): FAB position (`bottom-right`, `bottom-left`, `top-right`, `top-left`)
- `apiBaseUrl` (optional): Custom API base URL

**Usage**:
```tsx
<ChatbotWidget 
  websiteUrl="https://example.com"
  primaryColor="#667eea"
/>
```

---

#### `components/FloatingButton.tsx`
**Purpose**: Floating Action Button at screen corner

**Props**:
- `isOpen`: Whether chat overlay is open
- `onClick`: Click handler
- `unreadCount`: Optional unread message count
- `config`: ChatbotConfig object

**Features**:
- Smooth animations on hover
- Unread notification badge
- Customizable position and colors

---

#### `components/ChatOverlay.tsx`
**Purpose**: Main chat interface overlay

**Props**:
- `isOpen`: Whether overlay is visible
- `onClose`: Close handler
- `messages`: Array of chat messages
- `onSendMessage`: Message send handler
- `isLoading`: Loading state for API calls
- `error`: Error message to display
- `config`: ChatbotConfig object
- `onClearChat`: Clear history handler

**Features**:
- Auto-scrolling to latest message
- Loading indicator with animations
- Error display
- Empty state with greeting

---

#### `components/Message.tsx`
**Purpose**: Individual message bubble component

**Props**:
- `message`: ChatMessage object containing role, content, timestamp

**Features**:
- Different styling for user vs assistant messages
- Formatted timestamps
- Word wrapping

---

#### `components/MessageInput.tsx`
**Purpose**: Text input field with send button

**Props**:
- `onSend`: Send message handler
- `isLoading`: Loading state
- `disabled`: Disable input

**Features**:
- Auto-expanding textarea
- Send on Enter (Shift+Enter for newline)
- Disabled state while loading
- Loading animation

---

### Hooks

#### `hooks/useChatHistory.ts`
**Purpose**: Manage persistent chat history with localStorage

**Returns**:
```typescript
{
  messages: ChatMessage[];      // Current messages
  addMessage: Function;         // Add new message
  clearHistory: Function;       // Clear all messages
  isLoaded: boolean;           // Loading state
}
```

**Features**:
- Automatic persistence to localStorage
- Website-specific history (different URL = different history)
- Load on mount
- Manual clear option

---

#### `hooks/useChat.ts`
**Purpose**: Manage chat API interactions

**Returns**:
```typescript
{
  sendMessage: Function;      // Send message to API
  isLoading: boolean;        // Loading state
  error: string | null;      // Error message
  clearError: Function;      // Clear error
}
```

**Features**:
- Error handling
- Loading state management
- Message validation

---

### Services

#### `services/chatService.ts`
**Purpose**: Chat API client

**Methods**:
```typescript
sendMessage(request: ChatRequest): Promise<ChatResponse>
fetchWebsiteContext(url: string): Promise<string>
```

**Features**:
- Axios-based HTTP client
- Error handling
- Timeout management

---

#### `services/scrapeService.ts`
**Purpose**: Website content scraper API client

**Methods**:
```typescript
scrapeWebsite(url: string): Promise<ScrapedContent>
clearCache(): void
```

**Features**:
- Client-side caching (1 hour TTL)
- Error handling
- Content validation

---

### Types

#### `types/index.ts`
**Purpose**: All TypeScript interfaces

**Key Interfaces**:
```typescript
ChatMessage              // Message object
ChatbotConfig          // Widget configuration
ScrapedContent         // Scraped website data
ContentChunk           // Individual content chunk
ChatRequest            // API request format
ChatResponse           // API response format
PersistentChatState    // LocalStorage schema
```

---

### Styling

#### `styles/chatbot.css`
**Purpose**: Complete CSS styling for the widget

**Key Classes**:
- `.chatbot-fab` - Floating action button
- `.chatbot-overlay` - Chat window container
- `.chatbot-header` - Header with title and controls
- `.chatbot-messages` - Message container
- `.chatbot-message` - Individual message bubble
- `.chatbot-input-container` - Input area
- `.chatbot-input-field` - Text input
- `.chatbot-send-btn` - Send button

**Features**:
- Responsive design
- Smooth animations
- Position variants (top/bottom, left/right)
- Customizable colors
- Dark scrollbar styling

---

### API Routes

#### `api/chat.ts`
**Purpose**: Chat API endpoint handler

**Endpoint**: `POST /api/chat`

**Request**:
```json
{
  "message": "user query",
  "history": [{ "role": "user", "content": "..." }],
  "websiteUrl": "https://example.com"
}
```

**Response**:
```json
{
  "message": "AI response",
  "sources": ["https://example.com"]
}
```

**Logic**:
1. Scrapes website content for context
2. Builds system prompt with website content
3. Calls OpenAI GPT-4 API
4. Returns formatted response

---

#### `api/scrape.ts`
**Purpose**: Website content scraper endpoint

**Endpoint**: `POST /api/scrape`

**Request**:
```json
{
  "url": "https://example.com"
}
```

**Response**:
```json
{
  "context": "Website content...",
  "url": "https://example.com",
  "title": "Page Title",
  "wordCount": 1234
}
```

**Logic**:
1. Validates URL format
2. Fetches webpage with Axios
3. Parses HTML with Cheerio
4. Extracts main content
5. Cleans and returns text

---

### Configuration Files

#### `package.json`
**Purpose**: Dependencies and scripts

**Key Scripts**:
- `npm run dev` - Start development server
- `npm run build` - Production build
- `npm start` - Start production server

**Dependencies**:
- React 18, React DOM 18
- OpenAI SDK
- Axios (HTTP client)
- Cheerio (HTML parser)
- AI SDK (Vercel)

---

#### `tsconfig.json`
**Purpose**: TypeScript configuration

**Key Settings**:
- Target: ES2020
- Strict mode enabled
- Path aliases for imports
- React JSX support

---

#### `next.config.js`
**Purpose**: Next.js build configuration

**Settings**:
- React strict mode
- SWC minification
- API response limits

---

#### `tailwind.config.js`
**Purpose**: Tailwind CSS configuration

**Extensions**:
- Custom animations
- Primary colors
- Keyframes for widget animations

---

## Data Flow

### User Sends Message

```
User Types Message
    ↓
MessageInput Component
    ↓
useChat Hook (sendMessage)
    ↓
chatService.sendMessage()
    ↓
POST /api/chat
    ↓
Scrape Website (if needed) → POST /api/scrape
    ↓
Call OpenAI GPT-4 API
    ↓
Generate Response
    ↓
Return Response
    ↓
chatService receives response
    ↓
useChat updates state
    ↓
ChatbotWidget renders Message
    ↓
useChatHistory saves to localStorage
    ↓
User Sees Response
```

### Chat History Persistence

```
User Opens Widget
    ↓
useChatHistory Hook
    ↓
Load from localStorage
    ↓
Restore messages
    ↓
Display in ChatOverlay
    ↓
User Refreshes Page
    ↓
useChatHistory loads again
    ↓
Same messages appear
```

---

## Integration Points

### For Next.js Projects
1. Copy `src/` folder to your project
2. Copy `api/chat.ts` to `app/api/chat/route.ts`
3. Copy `api/scrape.ts` to `app/api/scrape/route.ts`
4. Import in root layout and render

### For React SPA
1. Copy `src/` folder
2. Set up separate backend server
3. Implement API endpoints in your backend
4. Import component and point to backend URL

### For Static Sites
1. Build as standalone bundle (UMD)
2. Embed via script tag
3. Initialize with JavaScript

---

## Extension Points

### Custom System Prompt
Edit in `api/chat.ts`:
```typescript
const systemPrompt = `Custom instructions...`;
```

### Custom Styling
Edit `src/styles/chatbot.css` or override classes:
```css
.chatbot-fab {
  background: linear-gradient(135deg, #your-color1 0%, #your-color2 100%);
}
```

### Custom API Model
Edit in `api/chat.ts`:
```typescript
model: 'gpt-3.5-turbo', // Change model
max_tokens: 200,        // Adjust tokens
temperature: 0.5,       // Adjust creativity
```

### Custom Storage Backend
Modify `hooks/useChatHistory.ts`:
```typescript
// Replace localStorage with database calls
const data = await fetch('/api/chat-history');
```

---

## Performance Metrics

### Bundle Size
- Component code: ~25 KB
- CSS styling: ~8 KB
- Total minified: ~15 KB

### API Response Time
- Chat response: 1-3 seconds (depends on OpenAI)
- Scrape time: 1-2 seconds
- Total round trip: 2-5 seconds

### LocalStorage Usage
- Per conversation: ~1-5 KB
- With 100 messages: ~50 KB

---

**For more detailed information, see the main README.md file.**
