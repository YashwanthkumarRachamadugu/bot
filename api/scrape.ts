import axios from 'axios';
import * as cheerio from 'cheerio';

interface ScrapeRequest {
  url: string;
}

interface ScrapeResponse {
  context: string;
  url: string;
  title: string;
  wordCount: number;
}

/**
 * This is a Next.js API route handler for scraping website content
 * File: api/scrape.ts or api/scrape/route.ts (for Next.js 13+)
 * 
 * Dependencies: axios, cheerio (add to package.json)
 * npm install axios cheerio
 */

const TIMEOUT = 10000;
const MAX_CONTENT_LENGTH = 50000; // Max characters to include in context

async function scrapeWebsite(url: string): Promise<{ title: string; content: string; wordCount: number }> {
  try {
    // Validate URL
    const urlObj = new URL(url);
    if (!['http:', 'https:'].includes(urlObj.protocol)) {
      throw new Error('Invalid URL protocol');
    }

    // Fetch the website
    const response = await axios.get(url, {
      timeout: TIMEOUT,
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
      maxRedirects: 5,
    });

    // Parse HTML
    const $ = cheerio.load(response.data);

    // Extract title
    let title = $('title').text();
    if (!title) {
      title = $('h1').first().text() || urlObj.hostname;
    }

    // Remove script and style elements
    $('script, style, nav, footer, .ads, .ad, [aria-hidden="true"]').remove();

    // Extract main content
    let content = '';

    // Try to find main content area
    const mainContent =
      $('main').html() ||
      $('[role="main"]').html() ||
      $('article').html() ||
      $('.content').html() ||
      $('body').html();

    if (mainContent) {
      content = cheerio.load(mainContent).text();
    }

    // Clean up content
    content = content
      .replace(/\s+/g, ' ') // Replace multiple spaces
      .trim()
      .substring(0, MAX_CONTENT_LENGTH);

    const wordCount = content.split(/\s+/).length;

    return {
      title,
      content,
      wordCount,
    };
  } catch (error) {
    console.error('Error scraping website:', error);
    throw new Error(`Failed to scrape website: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export async function POST(req: Request): Promise<Response> {
  try {
    const body = (await req.json()) as ScrapeRequest;
    const { url } = body;

    if (!url) {
      return new Response(
        JSON.stringify({ error: 'URL is required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const result = await scrapeWebsite(url);

    const response: ScrapeResponse = {
      context: result.content,
      url,
      title: result.title,
      wordCount: result.wordCount,
    };

    return new Response(JSON.stringify(response), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Scrape API error:', error);
    return new Response(
      JSON.stringify({
        error: 'Failed to scrape website',
        message:
          error instanceof Error ? error.message : 'An unexpected error occurred',
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
