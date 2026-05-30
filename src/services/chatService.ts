import axios from 'axios';
import { ChatRequest, ChatResponse } from '@types/index';

class ChatService {
  private apiBaseUrl: string;

  constructor(apiBaseUrl: string = '/api') {
    this.apiBaseUrl = apiBaseUrl;
  }

  async sendMessage(request: ChatRequest): Promise<ChatResponse> {
    try {
      const response = await axios.post<ChatResponse>(
        `${this.apiBaseUrl}/chat`,
        request,
        {
          timeout: 30000,
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message || error.message || 'Network error';
        throw new Error(message);
      }
      throw error;
    }
  }

  async fetchWebsiteContext(websiteUrl: string): Promise<string> {
    try {
      const response = await axios.post<{ context: string }>(
        `${this.apiBaseUrl}/scrape`,
        { url: websiteUrl },
        {
          timeout: 60000,
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      return response.data.context;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message || error.message || 'Failed to fetch website content';
        throw new Error(message);
      }
      throw error;
    }
  }
}

export const chatService = new ChatService();
