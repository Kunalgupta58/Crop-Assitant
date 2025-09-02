import React, { useState, useRef, useEffect } from 'react';
import { SendIcon } from './icons/SendIcon';
import { PaperclipIcon } from './icons/PaperclipIcon';
import { MicrophoneIcon } from './icons/MicrophoneIcon';
import type { Language } from '../types';

// Add SpeechRecognition types for window object
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

interface ChatInputProps {
  onSendMessage: (message: string, image?: { dataUrl: string; apiPart: object }) => void;
  isLoading: boolean;
  language: Language;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isLoading, language }) => {
  const [input, setInput] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [showAttachmentMenu, setShowAttachmentMenu] = useState(false);
  
  const [isListening, setIsListening] = useState(false);
  const [isSpeechSupported, setIsSpeechSupported] = useState(false);
  const recognitionRef = useRef<any>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const attachmentButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Stop any previous instance
    if (recognitionRef.current) {
        recognitionRef.current.stop();
        setIsListening(false);
    }
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      setIsSpeechSupported(true);
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = language === 'hi' ? 'hi-IN' : 'en-US';

      recognition.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0])
          .map((result) => result.transcript)
          .join('');
        setInput(transcript);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognitionRef.current = recognition;

    } else {
      setIsSpeechSupported(false);
      console.warn("Speech recognition not supported by this browser.");
    }
    
    // Cleanup on component unmount or language change
    return () => {
      recognitionRef.current?.stop();
    };
  }, [language]);


  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      setShowAttachmentMenu(false);
    }
    event.target.value = '';
  };
  
  const removeImage = () => {
      setImageFile(null);
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
      setImagePreview(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if ((!input.trim() && !imageFile) || isLoading) return;

    let imagePayload;
    if (imageFile) {
        const dataUrl = await new Promise<string>(resolve => {
            const reader = new FileReader();
            reader.onload = e => resolve(e.target!.result as string);
            reader.readAsDataURL(imageFile);
        });
        const base64Data = dataUrl.split(',')[1];
        imagePayload = {
            dataUrl: dataUrl,
            apiPart: { inlineData: { data: base64Data, mimeType: imageFile.type } }
        };
    }
    
    onSendMessage(input.trim(), imagePayload);

    setInput('');
    removeImage();
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSubmit(e as unknown as React.FormEvent);
    }
  };

  const handleMicClick = () => {
    if (!recognitionRef.current) return;
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      setInput('');
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const placeholderText = language === 'hi' ? 'अपनी फसलों के बारे में पूछें...' : 'Ask about your crops...';
  const showSendButton = input.trim() || imageFile;


  return (
    <div className="px-6 py-4 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-700">
        {imagePreview && (
            <div className="relative mb-2 w-24 h-24">
                <img src={imagePreview} alt="Selected preview" className="w-full h-full object-cover rounded-lg" />
                <button 
                    onClick={removeImage} 
                    className="absolute -top-2 -right-2 bg-slate-700 text-white rounded-full p-1 leading-none text-xs"
                    aria-label="Remove image"
                >
                    &#x2715;
                </button>
            </div>
        )}
      <form onSubmit={handleSubmit} className="flex items-start space-x-4">
        <div className="relative">
             <button
              type="button"
              ref={attachmentButtonRef}
              onClick={() => setShowAttachmentMenu(prev => !prev)}
              disabled={isLoading}
              className="p-3 bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full disabled:opacity-50 hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800"
              aria-label="Attach file"
            >
              <PaperclipIcon className="h-6 w-6" />
            </button>
            {showAttachmentMenu && (
                <div className="absolute bottom-full mb-2 w-48 bg-white dark:bg-slate-700 rounded-lg shadow-xl border border-slate-200 dark:border-slate-600 py-1">
                    <button type="button" onClick={() => cameraInputRef.current?.click()} className="block w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600">Take Photo</button>
                    <button type="button" onClick={() => fileInputRef.current?.click()} className="block w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600">Upload Photo</button>
                </div>
            )}
             <input type="file" accept="image/*" capture="environment" ref={cameraInputRef} onChange={handleFileChange} className="hidden" />
            <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
        </div>
       
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholderText}
          className="flex-1 p-3 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
          rows={1}
          disabled={isLoading}
          style={{maxHeight: '100px'}}
          aria-label="Chat input"
        />
        {showSendButton ? (
             <button
                type="submit"
                disabled={isLoading || (!input.trim() && !imageFile)}
                className="p-3 bg-emerald-500 text-white rounded-full disabled:bg-slate-400 disabled:cursor-not-allowed hover:bg-emerald-600 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800 self-end"
                aria-label="Send message"
              >
                <SendIcon className="h-6 w-6" />
             </button>
        ) : (
             <button
                type="button"
                onClick={handleMicClick}
                disabled={isLoading || !isSpeechSupported}
                className={`p-3 text-white rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-slate-800 self-end ${
                    isListening
                      ? 'bg-red-500 animate-pulse'
                      : 'bg-emerald-500 hover:bg-emerald-600'
                  } disabled:bg-slate-400 disabled:cursor-not-allowed`}
                aria-label={isListening ? 'Stop recording' : 'Start recording'}
              >
                <MicrophoneIcon className="h-6 w-6" />
             </button>
        )}
      </form>
    </div>
  );
};

export default ChatInput;