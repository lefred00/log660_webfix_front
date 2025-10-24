'use client';

import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';

type User = { firstName: string; lastName: string } | null;

interface AuthContextType {
    authenticated: boolean;
    user: User;
    login: (user: { firstName: string; lastName: string }) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User>(null);
    const authenticated = !!user;

    const router = useRouter();
    const pathname = usePathname();

    // Redirection auto si non authentifié (et qu'on n'est pas déjà sur /login)
    useEffect(() => {
        if (!authenticated && pathname !== '/login') {
            router.push('/login');
        }
    }, [authenticated, pathname, router]);

    const login = (u: { firstName: string; lastName: string }) => setUser(u);
    const logout = () => setUser(null);

    return (
        <AuthContext.Provider value={{ authenticated, user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
