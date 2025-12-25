export interface ChatMessage {
  _id: string;
  sender: string;
  receiver: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface Conversation {
  _id: string;
  participants: string[];
  lastMessage: ChatMessage;
  updatedAt: string;
}