import { OpenAI } from 'openai';
import { ChatRequest, ChatResponse } from '../../src/types/index';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * This is a Next.js API route handler
 * File: api/chat.ts or api/chat/route.ts (for Next.js 13+)
 * 
 * For other frameworks, adapt this to your framework's API route pattern
 */

async function fetchWebsiteContext(websiteUrl: string): Promise<string> {
  try {
    const response = await fetch('http://localhost:3000/api/scrape', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: websiteUrl }),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch website context');
    }

    const data = await response.json();
    return data.context;
  } catch (error) {
    console.error('Error fetching website context:', error);
    throw error;
  }
}

export async function POST(req: Request): Promise<Response> {
  try {
    const body = (await req.json()) as ChatRequest;
    const { message, history, websiteUrl } = body;

    if (!message || !websiteUrl) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return new Response(
        JSON.stringify({ error: 'OpenAI API key not configured' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Fetch website context
    const websiteContext = await fetchWebsiteContext(websiteUrl);

    // Build system prompt with website context
    const systemPrompt = `You are a helpful chatbot for the website "${websiteUrl}". 
You have been provided with the following content from the website:

${websiteContext}

Guidelines:
1. Answer questions ONLY based on the website content provided above.
2. If a user asks something not related to the website content, politely redirect them to ask about the website.
3. Be helpful, concise, and professional.
4. If you don't know the answer based on the provided content, say so and suggest visiting the website directly.
5. Do not make up information that is not in the provided content.`;

    // Convert history to OpenAI format
    const messages = history.map((msg) => ({
      role: msg.role as 'user' | 'assistant',
      content: msg.content,
    }));

    // Add current user message
    messages.push({
      role: 'user' as const,
      content: message,
    });

    // Call OpenAI API
    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system' as const,
          content: systemPrompt,
        },
        ...messages,
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    const assistantMessage =
      response.choices[0]?.message?.content ||
      'Sorry, I could not generate a response. Please try again.';

    const result: ChatResponse = {
      message: assistantMessage,
      sources: [websiteUrl],
    };

    return new Response(JSON.stringify(result), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Chat API error:', error);
    return new Response(
      JSON.stringify({
        error: 'Internal server error',
        message:
          error instanceof Error ? error.message : 'An unexpected error occurred',
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
