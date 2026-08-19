'use client';

import React, { useState } from 'react';
import { useI18n } from '@/context/I18nContext';
import { useJourney } from '@/context/JourneyContext';
import { SideMenu } from './SideMenu';
import { Menu, ArrowRight, ArrowLeft } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

export function TopBar() {
  const { t, isRTL, language, setLanguage } = useI18n();
  const { intent, resetJourney } = useJourney();
  const { colorMode, setColorMode } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const origin = intent?.origin?.city || intent?.origin?.country || intent?.origin?.name || '—';
  const dest = intent?.destination?.city || intent?.destination?.country || intent?.destination?.name || '—';

  return (
    <>
      <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-moon-white/80 dark:bg-cosmic-navy/80 border-b border-cosmic-navy/8 dark:border-white/8 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          {/* Left: Hamburger */}
          <button
            onClick={() => setMenuOpen(true)}
            className="p-2 rounded-lg text-cosmic-navy/60 dark:text-white/60 hover:bg-cosmic-navy/5 dark:hover:bg-white/5 transition-colors"
            aria-label="Open menu"
            id="topbar-hamburger"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Center: WASL + Journey Route */}
          <div className="flex items-center gap-3 flex-1 justify-center min-w-0">
            <button
              onClick={resetJourney}
              className="font-display font-bold text-lg text-cosmic-navy dark:text-white tracking-tight hover:text-cosmic-rose transition-colors flex-shrink-0"
            >
              WASL
            </button>

            {intent?.destination?.name && (
              <>
                <span className="text-cosmic-navy/20 dark:text-white/20 flex-shrink-0">|</span>
                <div className="flex items-center gap-1.5 min-w-0 overflow-hidden">
                  <span className="text-sm font-medium text-cosmic-navy/55 dark:text-white/45 truncate max-w-[80px] sm:max-w-[120px]">
                    {origin}
                  </span>
                  <span className="flex-shrink-0 text-cosmic-rose">
                    {isRTL
                      ? <ArrowLeft className="w-3.5 h-3.5" />
                      : <ArrowRight className="w-3.5 h-3.5" />
                    }
                  </span>
                  <span className="text-sm font-bold text-cosmic-navy dark:text-white truncate max-w-[80px] sm:max-w-[140px]">
                    {dest}
                  </span>
                </div>
              </>
            )}
          </div>

          {/* Right: Language + Theme */}
          <div className="flex items-center gap-1.5 flex-shrink-0">
            {/* Language toggle */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-cosmic-navy/60 dark:text-white/60 hover:text-cosmic-navy dark:hover:text-white hover:bg-cosmic-navy/5 dark:hover:bg-white/5 transition-all"
              id="topbar-lang-toggle"
            >
              {t.nav.switchLang}
            </button>

            {/* Theme toggle */}
            <button
              onClick={() => {
                const modes = ['light', 'dark', 'system'] as const;
                const curr = modes.indexOf(colorMode);
                setColorMode(modes[(curr + 1) % 3]);
              }}
              className="p-2 rounded-lg text-cosmic-navy/60 dark:text-white/60 hover:bg-cosmic-navy/5 dark:hover:bg-white/5 transition-all"
              title={colorMode}
              id="topbar-theme-toggle"
            >
              {colorMode === 'dark' ? '◑' : colorMode === 'light' ? '○' : '◐'}
            </button>
          </div>
        </div>
      </header>

      {/* Side Menu Drawer */}
      {menuOpen && <SideMenu onClose={() => setMenuOpen(false)} />}
    </>
  );
}
