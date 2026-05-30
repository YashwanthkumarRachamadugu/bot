import React from 'react';
import { ChatbotConfig } from '@types/index';

interface FloatingButtonProps {
  isOpen: boolean;
  onClick: () => void;
  unreadCount?: number;
  config: ChatbotConfig;
}

const FloatingButton: React.FC<FloatingButtonProps> = ({
  isOpen,
  onClick,
  unreadCount = 0,
  config,
}) => {
  if (isOpen) return null;

  const position = config.position || 'bottom-right';

  return (
    <button
      className={`chatbot-fab ${position}`}
      onClick={onClick}
      title="Open chatbot"
      aria-label="Open chatbot"
      style={{
        background: config.primaryColor
          ? `linear-gradient(135deg, ${config.primaryColor} 0%, ${config.accentColor || config.primaryColor} 100%)`
          : undefined,
      }}
    >
      💬
      {unreadCount > 0 && (
        <span
          style={{
            position: 'absolute',
            top: '-4px',
            right: '-4px',
            background: '#ef4444',
            color: 'white',
            width: '20px',
            height: '20px',
            borderRadius: '50%',
            fontSize: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {Math.min(unreadCount, 9)}
        </span>
      )}
    </button>
  );
};

export default FloatingButton;
