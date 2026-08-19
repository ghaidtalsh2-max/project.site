'use client';

import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { Sun, Moon, Laptop } from 'lucide-react';
import { useI18n } from '@/context/I18nContext';

export function ThemeToggle() {
  const { colorMode, setColorMode } = useTheme();
  const { t } = useI18n();

  return (
    <div className="inline-flex p-0.5 rounded-full border border-gray-200/80 dark:border-white/10 bg-white/70 dark:bg-wasl-navy-800/80 backdrop-blur-md shadow-sm">
      <button
        onClick={() => setColorMode('light')}
        className={`p-1.5 rounded-full text-xs transition-all ${
          colorMode === 'light'
            ? 'bg-wasl-pink-500 text-white shadow-sm'
            : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
        }`}
        title={t.nav.themeLight}
        aria-label="Light mode"
      >
        <Sun className="w-3.5 h-3.5" />
      </button>

      <button
        onClick={() => setColorMode('dark')}
        className={`p-1.5 rounded-full text-xs transition-all ${
          colorMode === 'dark'
            ? 'bg-wasl-pink-500 text-white shadow-sm'
            : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
        }`}
        title={t.nav.themeDark}
        aria-label="Dark mode"
      >
        <Moon className="w-3.5 h-3.5" />
      </button>

      <button
        onClick={() => setColorMode('system')}
        className={`p-1.5 rounded-full text-xs transition-all ${
          colorMode === 'system'
            ? 'bg-wasl-pink-500 text-white shadow-sm'
            : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
        }`}
        title={t.nav.themeSystem}
        aria-label="System mode"
      >
        <Laptop className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
