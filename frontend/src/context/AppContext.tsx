'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { User } from '@/types';
import { userAPI } from '@/lib/api';

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  loading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize theme from localStorage or default to dark
    const savedTheme = localStorage.getItem('theme') as 'dark' | 'light' || 'dark';
    setTheme(savedTheme);
    document.documentElement.classList.toggle('dark', savedTheme === 'dark');

    // Initialize user from localStorage or create default
    const initUser = async () => {
      try {
        const savedUserId = localStorage.getItem('userId');
        
        if (savedUserId) {
          const userData = await userAPI.getById(savedUserId);
          setUser(userData);
        } else {
          // Create default user
          const newUser = await userAPI.getOrCreate('Course Collector', 'user@example.com');
          localStorage.setItem('userId', newUser._id);
          setUser(newUser);
        }
      } catch (error) {
        console.error('Failed to initialize user:', error);
      } finally {
        setLoading(false);
      }
    };

    initUser();
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  return (
    <AppContext.Provider value={{ user, setUser, theme, toggleTheme, loading }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

