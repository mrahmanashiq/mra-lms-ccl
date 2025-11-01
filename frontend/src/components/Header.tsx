'use client';

import React, { useEffect, useState } from 'react';
import { Moon, Sun, Flame } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { userAPI } from '@/lib/api';
import type { UserStats } from '@/types';

export default function Header() {
  const { user, theme, toggleTheme } = useApp();
  const [stats, setStats] = useState<UserStats | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      if (user) {
        try {
          const userStats = await userAPI.getStats(user._id);
          setStats(userStats);
        } catch (error) {
          console.error('Failed to fetch stats:', error);
        }
      }
    };

    fetchStats();
    // Refresh stats every minute
    const interval = setInterval(fetchStats, 60000);
    return () => clearInterval(interval);
  }, [user]);

  return (
    <header className="bg-white dark:bg-dark-card border-b border-gray-200 dark:border-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              📚 Course LMS
            </h1>
            {user && (
              <div className="hidden sm:block text-sm text-gray-600 dark:text-gray-400">
                Welcome back, <span className="font-semibold text-gray-900 dark:text-white">{user.username}</span>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-4">
            {/* Streak Display */}
            {stats && (
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2 bg-orange-100 dark:bg-orange-900/30 px-3 py-2 rounded-lg">
                  <Flame className={`w-5 h-5 ${stats.currentStreak > 0 ? 'text-orange-500' : 'text-gray-400'}`} />
                  <div className="text-sm">
                    <div className="font-bold text-orange-600 dark:text-orange-400">
                      {stats.currentStreak} Day{stats.currentStreak !== 1 ? 's' : ''}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      Current Streak
                    </div>
                  </div>
                </div>

                <div className="hidden md:flex items-center space-x-2 bg-blue-100 dark:bg-blue-900/30 px-3 py-2 rounded-lg">
                  <div className="text-sm">
                    <div className="font-bold text-blue-600 dark:text-blue-400">
                      {stats.longestStreak} Day{stats.longestStreak !== 1 ? 's' : ''}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      Best Streak
                    </div>
                  </div>
                </div>

                <div className="hidden lg:flex items-center space-x-2 bg-green-100 dark:bg-green-900/30 px-3 py-2 rounded-lg">
                  <div className="text-sm">
                    <div className="font-bold text-green-600 dark:text-green-400">
                      {stats.totalVideosWatched}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      Videos Watched
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-100 dark:bg-dark-hover hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-gray-700" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

