import React, { useRef, useEffect } from 'react';
import type { ChatMessage } from '../types';
import { MessageRole } from '../types';
import Message from './Message';

interface ChatWindowProps {
  messages: ChatMessage[];
  isLoading: boolean;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ messages, isLoading }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  return (
    <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6">
      {messages.map((msg, index) => (
        <Message key={index} message={msg} />
      ))}
      {/* Fix: Use MessageRole.MODEL enum member instead of string literal 'model' for type safety. */}
      {isLoading && messages[messages.length - 1]?.role !== MessageRole.MODEL && (
        <Message message={{ role: MessageRole.MODEL, text: '...' }} />
      )}
    </div>
  );
};

export default ChatWindow;
