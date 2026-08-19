'use client';

import React from 'react';
import { useI18n } from '@/context/I18nContext';
import { Globe } from 'lucide-react';

export function LanguageSwitcher() {
  const { language, setLanguage } = useI18n();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  return (
    <button
      onClick={toggleLanguage}
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border border-gray-200/80 dark:border-white/10 bg-white/70 dark:bg-wasl-navy-800/80 backdrop-blur-md text-wasl-navy-900 dark:text-white hover:border-wasl-pink-400 dark:hover:border-wasl-pink-400 transition-all duration-200 shadow-sm"
      title="Switch Language / تغيير اللغة"
      aria-label="Toggle language between Arabic and English"
    >
      <Globe className="w-3.5 h-3.5 text-wasl-pink-500" />
      <span>{language === 'en' ? 'العربية' : 'English'}</span>
    </button>
  );
}
