import React, { useState, useEffect, useRef, useCallback } from 'react';
import { type Chat, type Part } from '@google/genai';
import { startChat } from '../services/geminiService';
import type { ChatMessage, Language, User } from '../types';
import { MessageRole } from '../types';
import Header from '../components/Header';
import ChatWindow from '../components/ChatWindow';
import ChatInput from '../components/ChatInput';
import ErrorDisplay from '../components/ErrorDisplay';

interface ChatPageProps {
  onSignOut: () => void;
  user: User;
}

const translations = {
  en: {
    welcome: "Namaste! I am your Digital Krishi Assistant. How can I help you with your farming today? You can ask about crops, soil, pests, or send a picture of a plant to identify issues.",
    errorInit: "Failed to initialize AI Assistant. Please check your API key and refresh the page.",
    errorNotInit: "Chat is not initialized. Please refresh.",
    errorGeneral: "Sorry, I encountered an error. Please try again.",
    defaultImagePrompt: "What is the issue with this plant? Please suggest a treatment.",
  },
  hi: {
    welcome: "नमस्ते! मैं आपका डिजिटल कृषि सहायक हूँ। आज मैं आपकी खेती में कैसे मदद कर सकता हूँ? आप फसलों, मिट्टी, कीटों के बारे में पूछ सकते हैं, या समस्याओं की पहचान के लिए पौधे की तस्वीर भेज सकते हैं।",
    errorInit: "एआई सहायक को शुरू करने में विफल। कृपया अपनी एपीआई कुंजी जांचें और पृष्ठ को ताज़ा करें।",
    errorNotInit: "चैट शुरू नहीं हुई है। कृपया ताज़ा करें।",
    errorGeneral: "क्षमा करें, मुझे एक त्रुटि मिली। कृपया पुन: प्रयास करें।",
    defaultImagePrompt: "इस पौधे में क्या समस्या है? इसका इलाज बताएं।",
  }
};

const ChatPage: React.FC<ChatPageProps> = ({ onSignOut, user }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState<Language>('en');
  const chatRef = useRef<Chat | null>(null);

  useEffect(() => {
    const initializeChat = async () => {
      try {
        setIsLoading(true);
        setMessages([]); // Clear messages on language change
        chatRef.current = startChat(language);
        setMessages([
          {
            role: MessageRole.MODEL,
            text: translations[language].welcome,
          },
        ]);
        setError(null);
      } catch (e) {
        console.error(e);
        setError(translations[language].errorInit);
      } finally {
        setIsLoading(false);
      }
    };
    initializeChat();
  }, [language]);

  const handleSendMessage = useCallback(async (userMessage: string, image?: { dataUrl: string; apiPart: object }) => {
    if (!chatRef.current) {
      setError(translations[language].errorNotInit);
      return;
    }

    setIsLoading(true);
    setError(null);
    
    const parts: Part[] = [];
    const messageForUi: ChatMessage = { role: MessageRole.USER, text: userMessage };
    
    if (image) {
        parts.push(image.apiPart as Part);
        messageForUi.image = image.dataUrl;
    }

    let promptText = userMessage.trim();
    if (image && !promptText) {
        promptText = translations[language].defaultImagePrompt;
        messageForUi.text = promptText;
    }

    if (promptText) {
        parts.push({ text: promptText });
    }
    
    if (parts.length === 0) {
      setIsLoading(false);
      return;
    }

    setMessages(prev => [...prev, messageForUi]);

    try {
      const stream = await chatRef.current.sendMessageStream({ message: parts });
      
      let modelResponse = '';
      setMessages(prev => [...prev, { role: MessageRole.MODEL, text: '...' }]);

      for await (const chunk of stream) {
        modelResponse += chunk.text;
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = { role: MessageRole.MODEL, text: modelResponse };
          return newMessages;
        });
      }
    } catch (e) {
      console.error(e);
      const errorMessage = translations[language].errorGeneral;
      setError(errorMessage);
       setMessages(prev => {
          const newMessages = [...prev];
          const lastMessage = newMessages[newMessages.length - 1];
          if(lastMessage.role === MessageRole.MODEL && lastMessage.text === '...'){
            newMessages[newMessages.length - 1] = { role: MessageRole.MODEL, text: errorMessage };
          } else {
             newMessages.push({ role: MessageRole.MODEL, text: errorMessage });
          }
          return newMessages;
        });
    } finally {
      setIsLoading(false);
    }
  }, [language]);

  return (
    <div className="flex flex-col h-screen max-h-screen font-sans text-slate-800 dark:text-slate-200">
      <Header user={user} language={language} onLanguageChange={setLanguage} onSignOut={onSignOut} />
      <div className="flex-1 flex flex-col items-center p-4 overflow-hidden">
        <div className="w-full max-w-4xl h-full flex flex-col bg-white dark:bg-slate-800 shadow-2xl rounded-2xl">
          {error && <ErrorDisplay message={error} />}
          <ChatWindow messages={messages} isLoading={isLoading} />
          <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} language={language} />
        </div>
      </div>
       <footer className="text-center text-xs text-slate-500 py-2">
         Digital Krishi Assistant
      </footer>
    </div>
  );
};

export default ChatPage;
