'use client';

import { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { User } from '@/types';
import { currentUser } from '@/data/mock/users';

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<boolean>;
    register: (data: RegisterData) => Promise<boolean>;
    logout: () => void;
}

interface RegisterData {
    name: string;
    email: string;
    phone: string;
    college: string;
    password: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const login = useCallback(async (email: string, password: string): Promise<boolean> => {
        setIsLoading(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Mock login - accept any credentials for demo
        if (email && password) {
            // Use mock current user for demo
            setUser(currentUser);
            setIsLoading(false);
            return true;
        }

        setIsLoading(false);
        return false;
    }, []);

    const register = useCallback(async (data: RegisterData): Promise<boolean> => {
        setIsLoading(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Mock registration - create new user
        if (data.email && data.password && data.name) {
            const newUser: User = {
                id: `user-${Date.now()}`,
                email: data.email,
                name: data.name,
                phone: data.phone,
                college: data.college,
                role: 'participant',
                registeredEvents: []
            };
            setUser(newUser);
            setIsLoading(false);
            return true;
        }

        setIsLoading(false);
        return false;
    }, []);

    const logout = useCallback(() => {
        setUser(null);
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated: !!user,
                isLoading,
                login,
                register,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
