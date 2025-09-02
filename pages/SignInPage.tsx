import React, { useState } from 'react';
import { LeafIcon } from '../components/icons/LeafIcon';
import { ArrowLeftIcon } from '../components/icons/ArrowLeftIcon';
import { authService } from '../services/authService';
import type { User } from '../types';

interface SignInPageProps {
  onSignInSuccess: (user: User) => void;
  onNavigateToSignUp: () => void;
  onBack: () => void;
}

const SignInPage: React.FC<SignInPageProps> = ({ onSignInSuccess, onNavigateToSignUp, onBack }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password) {
            setError("Please fill in all fields.");
            return;
        }
        setIsLoading(true);
        setError(null);
        try {
            const user = await authService.signIn(email, password, rememberMe);
            onSignInSuccess(user);
        } catch (err: any) {
            setError(err.message || 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-slate-100 dark:bg-slate-900 p-4">
             <button onClick={onBack} className="absolute top-6 left-6 flex items-center text-slate-600 dark:text-slate-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors">
                <ArrowLeftIcon className="h-5 w-5 mr-2" />
                Back to Welcome
            </button>
            <div className="w-full max-w-md bg-white dark:bg-slate-800 shadow-2xl rounded-2xl p-8 md:p-12">
                <div className="flex justify-center mb-6">
                    <LeafIcon className="h-12 w-12 text-emerald-500" />
                </div>
                <h2 className="text-3xl font-bold text-center text-slate-800 dark:text-slate-200 mb-2">Sign In</h2>
                <p className="text-center text-slate-500 dark:text-slate-400 mb-8">Welcome back to your Krishi Assistant.</p>
                <form onSubmit={handleSubmit} className="space-y-6">
                    {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            disabled={isLoading}
                            className="w-full p-3 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-50"
                            placeholder="you@example.com"
                        />
                    </div>
                     <div>
                        <label htmlFor="password" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Password</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            disabled={isLoading}
                            className="w-full p-3 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-50"
                            placeholder="••••••••"
                        />
                    </div>
                    <div className="flex items-center">
                        <input
                            id="remember-me"
                            name="remember-me"
                            type="checkbox"
                            checked={rememberMe}
                            onChange={(e) => setRememberMe(e.target.checked)}
                            className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-700 rounded"
                        />
                        <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-700 dark:text-slate-300">
                            Remember me
                        </label>
                    </div>
                    <button 
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-emerald-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-emerald-600 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800 disabled:bg-slate-400 disabled:cursor-not-allowed"
                    >
                        {isLoading ? 'Signing In...' : 'Sign In'}
                    </button>
                </form>
                <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-8">
                    Don't have an account?{' '}
                    <button onClick={onNavigateToSignUp} className="font-medium text-emerald-600 dark:text-emerald-400 hover:underline">
                        Sign Up
                    </button>
                </p>
            </div>
        </div>
    );
};

export default SignInPage;