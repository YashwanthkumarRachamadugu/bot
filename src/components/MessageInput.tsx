import React, { useRef, useEffect } from 'react';

interface MessageInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
  disabled?: boolean;
}

const MessageInput: React.FC<MessageInputProps> = ({ onSend, isLoading, disabled = false }) => {
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputRef.current && inputRef.current.value.trim()) {
      onSend(inputRef.current.value);
      inputRef.current.value = '';
      inputRef.current.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as any);
    }
  };

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
      inputRef.current.style.height = Math.min(inputRef.current.scrollHeight, 80) + 'px';
    }
  }, []);

  const handleInput = () => {
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
      inputRef.current.style.height = Math.min(inputRef.current.scrollHeight, 80) + 'px';
    }
  };

  return (
    <form className="chatbot-input-container" onSubmit={handleSubmit}>
      <textarea
        ref={inputRef}
        className="chatbot-input-field"
        placeholder="Type your message..."
        disabled={isLoading || disabled}
        onKeyDown={handleKeyDown}
        onInput={handleInput}
        rows={1}
      />
      <button
        type="submit"
        className="chatbot-send-btn"
        disabled={isLoading || disabled}
        title="Send message (Shift+Enter for new line)"
      >
        {isLoading ? (
          <span className="chatbot-loading">
            <span className="chatbot-loading-dot" />
            <span className="chatbot-loading-dot" />
            <span className="chatbot-loading-dot" />
          </span>
        ) : (
          '→'
        )}
      </button>
    </form>
  );
};

export default MessageInput;
