import React from 'react';
import { LeafIcon } from './icons/LeafIcon';
import type { Language, User } from '../types';

interface HeaderProps {
    language: Language;
    onLanguageChange: (language: Language) => void;
    onSignOut: () => void;
    user: User;
}

const Header: React.FC<HeaderProps> = ({ language, onLanguageChange, onSignOut, user }) => {
  const getButtonClasses = (lang: Language) => {
    const baseClasses = 'px-3 py-1 text-sm font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800 transition-colors';
    if (language === lang) {
      return `${baseClasses} bg-emerald-500 text-white`;
    }
    return `${baseClasses} bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600`;
  };

  return (
    <header className="bg-white dark:bg-slate-800 shadow-md w-full shrink-0">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center">
          <LeafIcon className="h-8 w-8 text-emerald-500 mr-3" />
          <h1 className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            Digital Krishi Assistant
          </h1>
        </div>
        <div className="flex items-center space-x-4">
            <span className="text-slate-600 dark:text-slate-300 text-sm hidden sm:block" aria-label={`Welcome message for ${user.name}`}>Welcome, {user.name}!</span>
            <div className="flex items-center space-x-2 p-1 bg-slate-100 dark:bg-slate-900 rounded-lg">
               <button onClick={() => onLanguageChange('en')} className={getButtonClasses('en')} aria-pressed={language === 'en'}>
                   English
               </button>
               <button onClick={() => onLanguageChange('hi')} className={getButtonClasses('hi')} aria-pressed={language === 'hi'}>
                   हिन्दी
               </button>
            </div>
            
             <button 
                onClick={onSignOut} 
                className="px-3 py-1 text-sm font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800 transition-colors bg-red-500 text-white hover:bg-red-600"
                aria-label="Sign out"
            >
               Sign Out
             </button>
            
        </div>
      </div>
    </header>
  );
};

export default Header;
