export enum MessageRole {
  USER = 'user',
  MODEL = 'model',
}

export interface ChatMessage {
  role: MessageRole;
  text: string;
  image?: string; // Base64 data URL for rendering
}

export type Language = 'en' | 'hi';

export interface User {
  name: string;
  email: string;
}
