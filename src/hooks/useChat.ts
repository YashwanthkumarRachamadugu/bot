import { useState, useCallback } from 'react';
import { ChatMessage } from '@types/index';
import { chatService } from '@services/chatService';

export function useChat(websiteUrl: string) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(
    async (message: string, history: ChatMessage[]): Promise<string | null> => {
      if (!message.trim()) return null;

      setIsLoading(true);
      setError(null);

      try {
        const response = await chatService.sendMessage({
          message,
          history,
          websiteUrl,
        });

        if (!response || !response.message) {
          throw new Error('Invalid response from chat service');
        }

        return response.message;
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : 'Failed to send message';
        setError(errorMessage);
        console.error('Chat error:', err);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [websiteUrl]
  );

  return {
    sendMessage,
    isLoading,
    error,
    clearError: () => setError(null),
  };
}
