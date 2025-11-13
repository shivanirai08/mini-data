'use client';

import React, { useState } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { Search, Moon, Sun, User } from 'lucide-react';

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="bg-bg-primary border-b border-border-primary px-4 md:px-6 py-3 md:py-4 min-h-[56px] md:h-16 flex items-center">
      <div className="flex items-center justify-between w-full">
        {/* Left: Logo and Title */}
        <div className="flex items-center gap-2 md:gap-3">
          <div className="w-8 h-8 md:w-9 md:h-9 bg-primary rounded-lg flex items-center justify-center shadow-sm">
            <span className="text-white font-bold text-base md:text-lg">MD</span>
          </div>
          <h1 className="text-base md:text-xl font-semibold text-text-primary">
            Data Dashboard
          </h1>
        </div>

        {/* Right: Search, Dark Mode, Avatar */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* Search Bar - Hidden on small mobile */}
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary" />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-40 md:w-64 pl-9 pr-4 py-2 text-sm bg-bg-secondary border border-border-primary rounded-md text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-md hover:bg-bg-secondary text-text-secondary hover:text-text-primary transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <Moon className="w-4 h-4 md:w-5 md:h-5" />
            ) : (
              <Sun className="w-4 h-4 md:w-5 md:h-5" />
            )}
          </button>

          {/* User Avatar */}
          <button
            className="flex items-center justify-center w-8 h-8 md:w-9 md:h-9 bg-primary rounded-full hover:bg-primary-dark transition-colors shadow-sm"
            aria-label="User profile"
          >
            <User className="w-4 h-4 md:w-5 md:h-5 text-white" />
          </button>
        </div>
      </div>
    </header>
  );
}
