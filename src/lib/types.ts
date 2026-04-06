export interface Business {
  business_id: string;
  name: string;
  system_prompt: string;
  accent_color: string;
}

export interface Conversation {
  id?: string;
  business_id: string;
  user_message: string;
  bot_response: string;
  timestamp: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
