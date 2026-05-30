import React, { useEffect, useRef } from 'react';
import { ChatMessage, ChatbotConfig } from '@types/index';
import Message from './Message';
import MessageInput from './MessageInput';

interface ChatOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
  isLoading: boolean;
  error?: string | null;
  config: ChatbotConfig;
  onClearChat: () => void;
}

const ChatOverlay: React.FC<ChatOverlayProps> = ({
  isOpen,
  onClose,
  messages,
  onSendMessage,
  isLoading,
  error,
  config,
  onClearChat,
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const position = config.position || 'bottom-right';

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  if (!isOpen) return null;

  const isEmpty = messages.length === 0;

  return (
    <div className={`chatbot-overlay ${position}`}>
      {/* Header */}
      <div className="chatbot-header">
        <h2 className="chatbot-header-title">Chat with us</h2>
        <div className="chatbot-header-actions">
          <button
            className="chatbot-header-btn"
            onClick={onClearChat}
            title="Clear chat history"
            aria-label="Clear chat"
          >
            🗑️
          </button>
          <button
            className="chatbot-header-btn"
            onClick={onClose}
            title="Close chat"
            aria-label="Close"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="chatbot-messages">
        {isEmpty ? (
          <div className="chatbot-empty">
            <div>
              <div className="chatbot-empty-icon">👋</div>
              <div className="chatbot-empty-text">
                Hello! Ask me anything about our website.
              </div>
            </div>
          </div>
        ) : (
          <>
            {messages.map((msg) => (
              <Message key={msg.id} message={msg} />
            ))}
            {isLoading && (
              <div className="chatbot-message assistant">
                <div className="chatbot-message-content">
                  <div className="chatbot-loading">
                    <span className="chatbot-loading-dot" />
                    <span className="chatbot-loading-dot" />
                    <span className="chatbot-loading-dot" />
                  </div>
                </div>
              </div>
            )}
            {error && (
              <div className="chatbot-error">
                ⚠️ {error}
              </div>
            )}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Input Area */}
      <MessageInput onSend={onSendMessage} isLoading={isLoading} />
    </div>
  );
};

export default ChatOverlay;
