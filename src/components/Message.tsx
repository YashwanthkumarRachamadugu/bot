import React from 'react';
import { ChatMessage } from '@types/index';

interface MessageProps {
  message: ChatMessage;
}

const Message: React.FC<MessageProps> = ({ message }) => {
  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className={`chatbot-message ${message.role}`}>
      <div>
        <div className="chatbot-message-content">{message.content}</div>
        <div className="chatbot-message-timestamp">{formatTime(message.timestamp)}</div>
      </div>
    </div>
  );
};

export default Message;
