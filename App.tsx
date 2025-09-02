import React, { useState, useEffect } from 'react';
import LandingPage from './pages/LandingPage';
import SignInPage from './pages/SignInPage';
import SignUpPage from './pages/SignUpPage';
import ChatPage from './pages/ChatPage';
import { authService } from './services/authService';
import type { User } from './types';

type Page = 'landing' | 'signin' | 'signup';

const App: React.FC = () => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [page, setPage] = useState<Page>('landing');
    const [isInitializing, setIsInitializing] = useState(true);

    useEffect(() => {
        // Check for an existing session when the app loads
        const user = authService.getCurrentUser();
        if (user) {
            setCurrentUser(user);
        }
        setIsInitializing(false);
    }, []);

    const handleSignOut = () => {
        authService.signOut();
        setCurrentUser(null);
        setPage('landing'); // Navigate to landing page after sign out
    };
    
    // Render a loading state or nothing while checking for an existing session
    if (isInitializing) {
        return <div className="flex items-center justify-center h-screen bg-slate-100 dark:bg-slate-900"></div>;
    }

    // If a user is logged in, show the main chat application
    if (currentUser) {
        return <ChatPage user={currentUser} onSignOut={handleSignOut} />;
    }

    // Otherwise, show the appropriate authentication page
    switch (page) {
        case 'signin':
            return <SignInPage 
                        onSignInSuccess={setCurrentUser} 
                        onNavigateToSignUp={() => setPage('signup')} 
                        onBack={() => setPage('landing')}
                    />;
        case 'signup':
            return <SignUpPage 
                        onSignUpSuccess={setCurrentUser} 
                        onNavigateToSignIn={() => setPage('signin')} 
                        onBack={() => setPage('landing')}
                    />;
        case 'landing':
        default:
            return <LandingPage 
                        onNavigateToSignIn={() => setPage('signin')} 
                        onNavigateToSignUp={() => setPage('signup')} 
                    />;
    }
};

export default App;
