import React, { createContext, useContext, useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuth } from './AuthContext';
import { ChatMessage, Conversation } from 'shared';

interface ChatContextType {
  socket: Socket | null;
  messages: ChatMessage[];
  sendMessage: (receiverId: string, content: string) => void;
  conversations: Conversation[];
}

const ChatContext = createContext<ChatContextType | null>(null);

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated } = useAuth();
  const [socket, setSocket] = useState<Socket | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);

  useEffect(() => {
    if (isAuthenticated && user) {
      const newSocket = io('http://localhost:3000', {
        auth: {
          token: localStorage.getItem('accessToken')
        }
      });

      newSocket.on('new_message', (message: ChatMessage) => {
        setMessages(prev => [...prev, message]);
      });

      setSocket(newSocket);

      return () => {
        newSocket.close();
      };
    }
  }, [isAuthenticated, user]);

  const sendMessage = (receiverId: string, content: string) => {
    if (socket) {
      socket.emit('send_message', { receiverId, content });
    }
  };

  return (
    <ChatContext.Provider value={{ socket, messages, sendMessage, conversations }}>
      {children}
    </ChatContext.Provider>
  );
}

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) throw new Error('useChat must be used within ChatProvider');
  return context;
};