'use client';

import React, { useState, useCallback } from 'react';
import { ChatbotConfig } from '@types/index';
import { useChatHistory } from '@hooks/useChatHistory';
import { useChat } from '@hooks/useChat';
import FloatingButton from './FloatingButton';
import ChatOverlay from './ChatOverlay';
import '@styles/chatbot.css';

interface ChatbotWidgetProps extends Partial<ChatbotConfig> {
  websiteUrl: string;
}

const ChatbotWidget: React.FC<ChatbotWidgetProps> = ({
  websiteUrl,
  primaryColor,
  accentColor,
  position = 'bottom-right',
  apiBaseUrl = '/api',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const { messages, addMessage, clearHistory, isLoaded } = useChatHistory(websiteUrl);
  const { sendMessage, isLoading, error, clearError } = useChat(websiteUrl);

  const config: ChatbotConfig = {
    websiteUrl,
    primaryColor,
    accentColor,
    position,
    apiBaseUrl,
  };

  const handleSendMessage = useCallback(
    async (messageText: string) => {
      if (!messageText.trim() || isLoading) return;

      // Add user message
      addMessage('user', messageText);

      // Clear any previous errors
      clearError();

      // Send to API
      const response = await sendMessage(messageText, messages);

      if (response) {
        // Add assistant response
        addMessage('assistant', response);
      }
    },
    [messages, isLoading, sendMessage, addMessage, clearError]
  );

  const handleClearChat = () => {
    clearHistory();
  };

  if (!isLoaded) {
    return null; // Don't render until history is loaded
  }

  return (
    <>
      <FloatingButton
        isOpen={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        config={config}
      />
      <ChatOverlay
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        messages={messages}
        onSendMessage={handleSendMessage}
        isLoading={isLoading}
        error={error}
        config={config}
        onClearChat={handleClearChat}
      />
    </>
  );
};

export default ChatbotWidget;
