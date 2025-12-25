export interface ChatMessage {
  _id: string;
  sender: string;
  receiver: string;
  content: string;
  timestamp: Date;
  read: boolean;
}

export interface Conversation {
  _id: string;
  participants: string[];
  lastMessage: ChatMessage;
  updatedAt: Date;
}