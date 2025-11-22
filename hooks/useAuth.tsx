
import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { User } from '../types';

interface AuthContextType {
  currentUser: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('currentUser');
      if (storedUser) {
        setCurrentUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('currentUser');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = useCallback(async (email: string, password: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => { // Simulate network delay
        try {
          const users: User[] = JSON.parse(localStorage.getItem('users') || '[]');
          const user = users.find(u => u.email === email);

          // In a real app, you would compare a hashed password.
          // This is a simplified check for demonstration.
          if (user && atob(user.passwordHash) === password) {
            setCurrentUser(user);
            localStorage.setItem('currentUser', JSON.stringify(user));
            resolve();
          } else {
            reject(new Error('Invalid email or password.'));
          }
        } catch (error) {
            reject(new Error('An error occurred during login.'));
        }
      }, 1000);
    });
  }, []);

  const register = useCallback(async (name: string, email: string, password: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => { // Simulate network delay
        try {
            const users: User[] = JSON.parse(localStorage.getItem('users') || '[]');
            if (users.some(u => u.email === email)) {
                return reject(new Error('An account with this email already exists.'));
            }

            const newUser: User = {
                id: Date.now().toString(),
                name,
                email,
                passwordHash: btoa(password), // VERY INSECURE: for demo only
            };

            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
            resolve();
        } catch (error) {
            reject(new Error('An error occurred during registration.'));
        }
      }, 1000);
    });
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  }, []);

  const value = { currentUser, loading, login, register, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
