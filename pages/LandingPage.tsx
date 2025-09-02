import React from 'react';
import { LeafIcon } from '../components/icons/LeafIcon';

interface LandingPageProps {
  onNavigateToSignIn: () => void;
  onNavigateToSignUp: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onNavigateToSignIn, onNavigateToSignUp }) => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 p-4">
      <div className="text-center max-w-2xl mx-auto">
        <div className="flex justify-center mb-6">
          <LeafIcon className="h-20 w-20 text-emerald-500" />
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-emerald-600 dark:text-emerald-400 mb-4">
          Welcome to Digital Krishi Assistant
        </h1>
        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10">
          Your AI-powered guide to smarter, sustainable farming. Get instant advice on crops, pests, and soil health.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <button 
            onClick={onNavigateToSignIn}
            className="w-full sm:w-auto bg-emerald-500 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-emerald-600 transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
          >
            Sign In
          </button>
          <button 
            onClick={onNavigateToSignUp}
            className="w-full sm:w-auto bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold py-3 px-8 rounded-lg text-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
          >
            Sign Up
          </button>
        </div>
      </div>
       <footer className="absolute bottom-4 text-center text-xs text-slate-500 py-2">
         Digital Krishi Assistant &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
};

export default LandingPage;
