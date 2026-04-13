import Anthropic from '@anthropic-ai/sdk';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const { message, systemPrompt, conversationHistory } = await req.json();

  if (!message || !systemPrompt) {
    return NextResponse.json({ error: 'Missing message or systemPrompt' }, { status: 400 });
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
  }

  const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
  });

  try {
    const messages: { role: 'user' | 'assistant'; content: string }[] = [
      ...(conversationHistory || []),
      { role: 'user', content: message },
    ];

    const response = await anthropic.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 1024,
      system: systemPrompt,
      messages,
    });

    const textContent = response.content.find((block) => block.type === 'text');
    const reply = textContent ? textContent.text : '';

    return NextResponse.json({ reply });
  } catch (error) {
    console.error('Demo chat API error:', error);
    return NextResponse.json({ error: 'Failed to generate response' }, { status: 500 });
  }
}
