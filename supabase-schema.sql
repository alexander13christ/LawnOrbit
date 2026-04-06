-- Supabase Schema for LawnOrbit
-- Run this in your Supabase SQL editor to create the required tables

-- Businesses table
CREATE TABLE businesses (
  business_id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  system_prompt TEXT NOT NULL,
  accent_color TEXT NOT NULL DEFAULT '#3B82F6',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Conversations table
CREATE TABLE conversations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id TEXT NOT NULL REFERENCES businesses(business_id),
  user_message TEXT NOT NULL,
  bot_response TEXT NOT NULL,
  timestamp TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster queries by business_id
CREATE INDEX idx_conversations_business_id ON conversations(business_id);
CREATE INDEX idx_conversations_timestamp ON conversations(timestamp DESC);

-- Enable Row Level Security (optional but recommended)
ALTER TABLE businesses ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;

-- Allow public read access to businesses (for fetching system_prompt and accent_color)
CREATE POLICY "Allow public read access to businesses"
  ON businesses
  FOR SELECT
  TO anon
  USING (true);

-- Allow public insert to conversations (for logging chats)
CREATE POLICY "Allow public insert to conversations"
  ON conversations
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Example: Insert a demo business
INSERT INTO businesses (business_id, name, system_prompt, accent_color)
VALUES (
  'demo-business-123',
  'Green Thumb Lawn Care',
  'You are a helpful assistant for Green Thumb Lawn Care, a professional lawn care company. Help customers with questions about lawn maintenance, scheduling services, pricing inquiries, and lawn care tips. Be friendly, professional, and knowledgeable about lawn care best practices. Our services include mowing, fertilization, weed control, aeration, and landscaping.',
  '#22C55E'
);
