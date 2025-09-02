import type { User } from '../types';

// In a real app, this would be an API call. We are using localStorage as a mock database.
const USERS_KEY = 'krishi_users';
const CURRENT_USER_SESSION_KEY = 'krishi_currentUser_session'; // For temporary session
const CURRENT_USER_PERSISTENT_KEY = 'krishi_currentUser_persistent'; // For "Remember me"


// Helper to get users from localStorage
const getUsers = (): Record<string, Omit<User, 'email'> & { passwordHash: string }> => {
    const users = localStorage.getItem(USERS_KEY);
    return users ? JSON.parse(users) : {};
};

// Helper to save users to localStorage
const saveUsers = (users: object) => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const authService = {
    async signUp(name: string, email: string, password: string): Promise<User> {
        // Simulate network delay
        await new Promise(res => setTimeout(res, 500));

        const users = getUsers();
        if (users[email]) {
            throw new Error('An account with this email already exists.');
        }

        // In a real app, you would hash the password. We store it directly for simplicity.
        users[email] = { name, passwordHash: password };
        saveUsers(users);

        const newUser = { name, email };
        // A new sign-up creates a temporary session
        sessionStorage.setItem(CURRENT_USER_SESSION_KEY, JSON.stringify(newUser));
        // Clear any previous persistent sessions
        localStorage.removeItem(CURRENT_USER_PERSISTENT_KEY);
        return newUser;
    },

    async signIn(email: string, password: string, rememberMe: boolean): Promise<User> {
        // Simulate network delay
        await new Promise(res => setTimeout(res, 500));

        const users = getUsers();
        const userRecord = users[email];

        if (!userRecord || userRecord.passwordHash !== password) {
            throw new Error('Invalid email or password.');
        }

        const loggedInUser = { name: userRecord.name, email };
        
        // Store session based on whether "Remember me" was checked
        if (rememberMe) {
            localStorage.setItem(CURRENT_USER_PERSISTENT_KEY, JSON.stringify(loggedInUser));
            sessionStorage.removeItem(CURRENT_USER_SESSION_KEY);
        } else {
            sessionStorage.setItem(CURRENT_USER_SESSION_KEY, JSON.stringify(loggedInUser));
            localStorage.removeItem(CURRENT_USER_PERSISTENT_KEY);
        }

        return loggedInUser;
    },

    signOut(): void {
        sessionStorage.removeItem(CURRENT_USER_SESSION_KEY);
        localStorage.removeItem(CURRENT_USER_PERSISTENT_KEY);
    },

    getCurrentUser(): User | null {
        // Prioritize persistent session over the temporary one
        const persistentUser = localStorage.getItem(CURRENT_USER_PERSISTENT_KEY);
        if (persistentUser) {
            return JSON.parse(persistentUser);
        }
        
        const sessionUser = sessionStorage.getItem(CURRENT_USER_SESSION_KEY);
        return sessionUser ? JSON.parse(sessionUser) : null;
    }
};