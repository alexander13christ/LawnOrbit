import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { createClient } from '@supabase/supabase-js';
import { Business, ChatMessage } from '@/lib/types';

function getSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    throw new Error('Supabase environment variables not configured');
  }
  return createClient(url, key);
}

function getAnthropicClient() {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error('Anthropic API key not configured');
  }
  return new Anthropic({ apiKey });
}

export async function POST(request: NextRequest) {
  try {
    const supabase = getSupabaseClient();
    const anthropic = getAnthropicClient();

    const { business_id, message, conversation_history } = await request.json();

    if (!business_id || !message) {
      return NextResponse.json(
        { error: 'business_id and message are required' },
        { status: 400 }
      );
    }

    // Fetch business details from Supabase
    const { data: business, error: businessError } = await supabase
      .from('businesses')
      .select('*')
      .eq('business_id', business_id)
      .single();

    if (businessError || !business) {
      return NextResponse.json(
        { error: 'Business not found' },
        { status: 404 }
      );
    }

    const typedBusiness = business as Business;

    // Build messages array for Claude
    const messages: { role: 'user' | 'assistant'; content: string }[] = [
      ...(conversation_history || []).map((msg: ChatMessage) => ({
        role: msg.role,
        content: msg.content,
      })),
      { role: 'user' as const, content: message },
    ];

    // Call Claude API with claude-haiku-4-5
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system: typedBusiness.system_prompt,
      messages,
    });

    const botResponse =
      response.content[0].type === 'text' ? response.content[0].text : '';

    // Log conversation to Supabase
    const { error: logError } = await supabase.from('conversations').insert({
      business_id,
      user_message: message,
      bot_response: botResponse,
      timestamp: new Date().toISOString(),
    });

    if (logError) {
      console.error('Failed to log conversation:', logError);
    }

    return NextResponse.json({
      response: botResponse,
      business_name: typedBusiness.name,
      accent_color: typedBusiness.accent_color,
    });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
