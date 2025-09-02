import React from 'react';
import type { ChatMessage } from '../types';
import { MessageRole } from '../types';
import { UserIcon } from './icons/UserIcon';
import { BotIcon } from './icons/BotIcon';

interface MessageProps {
  message: ChatMessage;
}

const Message: React.FC<MessageProps> = ({ message }) => {
  const isUser = message.role === MessageRole.USER;

  const wrapperClasses = isUser ? 'flex justify-end' : 'flex justify-start';
  const bubbleClasses = isUser
    ? 'bg-emerald-500 text-white rounded-l-2xl rounded-tr-2xl'
    : 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-r-2xl rounded-tl-2xl';

  const Icon = isUser ? UserIcon : BotIcon;
  const iconClasses = isUser 
    ? 'text-emerald-500 bg-white dark:bg-slate-900 rounded-full p-1' 
    : 'text-emerald-500 bg-white dark:bg-slate-900 rounded-full p-1';
  const iconContainerClasses = isUser ? 'ml-3 order-2' : 'mr-3 order-1';

  return (
    <div className={`flex items-start max-w-2xl ${wrapperClasses} mx-auto w-full`}>
      <div className={iconContainerClasses}>
         <Icon className={`h-8 w-8 ${iconClasses}`} />
      </div>
      <div className={`px-5 py-3 ${bubbleClasses} max-w-xl order-1 prose prose-slate dark:prose-invert prose-p:my-2 prose-headings:my-2`}>
        {message.image && (
          <img 
            src={message.image} 
            alt="User upload" 
            className="rounded-lg mb-2 max-w-xs h-auto"
          />
        )}
        {message.text === '...' ? (
            <div className="flex items-center justify-center space-x-1">
                <span className="sr-only">Loading...</span>
                <div className="h-2 w-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="h-2 w-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="h-2 w-2 bg-slate-400 rounded-full animate-bounce"></div>
            </div>
        ) : (
          message.text && <p className="whitespace-pre-wrap">{message.text}</p>
        )}
      </div>
    </div>
  );
};

export default Message;