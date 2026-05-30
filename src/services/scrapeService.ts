import axios from 'axios';
import { ScrapedContent } from '@types/index';

class ScrapeService {
  private apiBaseUrl: string;
  private scrapeCache: Map<string, ScrapedContent> = new Map();

  constructor(apiBaseUrl: string = '/api') {
    this.apiBaseUrl = apiBaseUrl;
  }

  async scrapeWebsite(url: string): Promise<ScrapedContent> {
    // Check cache first
    if (this.scrapeCache.has(url)) {
      const cached = this.scrapeCache.get(url)!;
      // Return cache if less than 1 hour old
      if (Date.now() - cached.metadata.scrapedAt < 3600000) {
        return cached;
      }
    }

    try {
      const response = await axios.post<ScrapedContent>(
        `${this.apiBaseUrl}/scrape`,
        { url },
        {
          timeout: 60000,
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      // Cache the result
      this.scrapeCache.set(url, response.data);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message ||
          error.message ||
          'Failed to scrape website';
        throw new Error(message);
      }
      throw error;
    }
  }

  clearCache(): void {
    this.scrapeCache.clear();
  }
}

export const scrapeService = new ScrapeService();
