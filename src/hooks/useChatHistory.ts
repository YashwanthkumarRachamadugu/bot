import { useState, useCallback, useEffect } from 'react';
import { ChatMessage, PersistentChatState } from '@types/index';

const STORAGE_KEY = 'chatbot_widget_chat_history';

export function useChatHistory(websiteUrl: string) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load messages from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const state: PersistentChatState = JSON.parse(stored);
        // Only load if it's for the same website
        if (state.websiteUrl === websiteUrl) {
          setMessages(state.messages);
        }
      }
    } catch (error) {
      console.error('Failed to load chat history:', error);
    }
    setIsLoaded(true);
  }, [websiteUrl]);

  // Save messages to localStorage whenever they change
  useEffect(() => {
    if (!isLoaded) return;
    try {
      const state: PersistentChatState = {
        messages,
        websiteUrl,
        lastUpdated: Date.now(),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error('Failed to save chat history:', error);
    }
  }, [messages, websiteUrl, isLoaded]);

  const addMessage = useCallback(
    (role: 'user' | 'assistant', content: string) => {
      const newMessage: ChatMessage = {
        id: `msg_${Date.now()}_${Math.random()}`,
        role,
        content,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, newMessage]);
      return newMessage;
    },
    []
  );

  const clearHistory = useCallback(() => {
    setMessages([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Failed to clear chat history:', error);
    }
  }, []);

  return {
    messages,
    addMessage,
    clearHistory,
    isLoaded,
  };
}
