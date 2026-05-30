export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface ChatbotConfig {
  websiteUrl: string;
  primaryColor?: string;
  accentColor?: string;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  apiBaseUrl?: string;
  enableOfflineMode?: boolean;
}

export interface ScrapedContent {
  url: string;
  title: string;
  content: string;
  chunks: ContentChunk[];
  metadata: {
    scrapedAt: number;
    wordCount: number;
  };
}

export interface ContentChunk {
  id: string;
  content: string;
  pageUrl: string;
  order: number;
}

export interface ChatRequest {
  message: string;
  history: ChatMessage[];
  websiteContext: string;
}

export interface ChatResponse {
  message: string;
  sources?: string[];
}

export interface PersistentChatState {
  messages: ChatMessage[];
  websiteUrl: string;
  lastUpdated: number;
}
