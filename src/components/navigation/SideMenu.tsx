'use client';

import React, { useEffect } from 'react';
import { useI18n } from '@/context/I18nContext';
import { useJourney } from '@/context/JourneyContext';
import { useTheme } from '@/context/ThemeContext';
import {
  X,
  Compass,
  MapPin,
  Languages,
  Landmark,
  ShieldAlert,
  Globe2,
  Sparkles,
  RefreshCw,
  Sun,
  Moon,
  Monitor,
} from 'lucide-react';

interface SideMenuProps {
  onClose: () => void;
}

export function SideMenu({ onClose }: SideMenuProps) {
  const { t, isRTL, language, setLanguage } = useI18n();
  const { mode, activeTab, setActiveTab, resetJourney } = useJourney();
  const { colorMode, setColorMode } = useTheme();

  // Close on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  // Prevent body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const navItems = [
    { id: 'overview', icon: Compass, label: t.nav.journey },
    { id: 'places', icon: MapPin, label: t.nav.places },
    { id: 'culture', icon: Sparkles, label: t.nav.culture },
    { id: 'language', icon: Languages, label: t.nav.language },
    { id: 'translate', icon: Globe2, label: t.nav.translate },
    { id: 'religion', icon: Landmark, label: t.nav.religion },
    { id: 'safety', icon: ShieldAlert, label: t.nav.safety },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      <div
        className="drawer-overlay"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="drawer-panel bg-moon-white dark:bg-[#0D1628] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-cosmic-navy/8 dark:border-white/8">
          <div>
            <span className="font-display font-bold text-xl text-cosmic-navy dark:text-white tracking-tight">
              WASL
            </span>
            <span className="text-xs font-medium text-cosmic-navy/40 dark:text-white/35 ms-2">
              وصل
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-cosmic-navy/50 dark:text-white/40 hover:bg-cosmic-navy/5 dark:hover:bg-white/5 transition-colors"
            id="side-menu-close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {mode === 'arrived' && (
            <>
              <p className="px-3 mb-2 text-[11px] font-bold uppercase tracking-widest text-cosmic-navy/35 dark:text-white/30">
                {isRTL ? 'التنقل' : 'Navigate'}
              </p>
              <ul className="space-y-1 mb-6">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        onClick={() => handleNavClick(item.id)}
                        className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                          isActive
                            ? 'bg-cosmic-rose/10 dark:bg-cosmic-rose/15 text-cosmic-rose dark:text-[#F5A7C6]'
                            : 'text-cosmic-navy/65 dark:text-white/55 hover:bg-cosmic-navy/5 dark:hover:bg-white/5 hover:text-cosmic-navy dark:hover:text-white'
                        }`}
                        id={`menu-nav-${item.id}`}
                      >
                        <Icon className={`w-4.5 h-4.5 flex-shrink-0 ${isActive ? 'text-cosmic-rose dark:text-[#F5A7C6]' : 'text-cosmic-navy/40 dark:text-white/35'}`} />
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="ms-auto w-1.5 h-1.5 rounded-full bg-cosmic-rose dark:bg-[#F5A7C6]" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="h-px bg-cosmic-navy/8 dark:bg-white/8 mx-3 mb-5" />
            </>
          )}

          {/* Settings Section */}
          <p className="px-3 mb-2 text-[11px] font-bold uppercase tracking-widest text-cosmic-navy/35 dark:text-white/30">
            {t.nav.appearance}
          </p>
          <div className="px-3 mb-5">
            <div className="flex rounded-xl overflow-hidden border border-cosmic-navy/10 dark:border-white/10">
              {(['light', 'dark', 'system'] as const).map((m, i) => {
                const icons = [<Sun key="s" className="w-3.5 h-3.5" />, <Moon key="m" className="w-3.5 h-3.5" />, <Monitor key="mo" className="w-3.5 h-3.5" />];
                const labels = [t.nav.themeLight, t.nav.themeDark, t.nav.themeSystem];
                return (
                  <button
                    key={m}
                    onClick={() => setColorMode(m)}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold transition-all ${
                      colorMode === m
                        ? 'bg-cosmic-navy dark:bg-white text-white dark:text-cosmic-navy'
                        : 'bg-transparent text-cosmic-navy/50 dark:text-white/40 hover:bg-cosmic-navy/5 dark:hover:bg-white/5'
                    } ${i > 0 ? 'border-s border-cosmic-navy/10 dark:border-white/10' : ''}`}
                    id={`menu-theme-${m}`}
                  >
                    {icons[i]}
                    <span className="hidden sm:inline">{labels[i]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="px-3 mb-2 text-[11px] font-bold uppercase tracking-widest text-cosmic-navy/35 dark:text-white/30">
            {t.nav.languageSettings}
          </p>
          <div className="px-3 mb-5">
            <div className="flex rounded-xl overflow-hidden border border-cosmic-navy/10 dark:border-white/10">
              {(['en', 'ar'] as const).map((lang, i) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`flex-1 py-2.5 text-xs font-bold transition-all ${
                    language === lang
                      ? 'bg-cosmic-navy dark:bg-white text-white dark:text-cosmic-navy'
                      : 'bg-transparent text-cosmic-navy/50 dark:text-white/40 hover:bg-cosmic-navy/5 dark:hover:bg-white/5'
                  } ${i > 0 ? 'border-s border-cosmic-navy/10 dark:border-white/10' : ''}`}
                  id={`menu-lang-${lang}`}
                >
                  {lang === 'en' ? 'English' : 'العربية'}
                </button>
              ))}
            </div>
          </div>

          {/* New Journey */}
          {mode === 'arrived' && (
            <>
              <div className="h-px bg-cosmic-navy/8 dark:bg-white/8 mx-3 mb-5" />
              <div className="px-3">
                <button
                  onClick={() => { resetJourney(); onClose(); }}
                  className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-semibold text-cosmic-navy/55 dark:text-white/45 hover:bg-cosmic-navy/5 dark:hover:bg-white/5 hover:text-cosmic-navy dark:hover:text-white transition-all"
                  id="menu-new-journey"
                >
                  <RefreshCw className="w-4 h-4 text-cosmic-navy/35 dark:text-white/30" />
                  <span>{t.nav.newJourney}</span>
                </button>
              </div>
            </>
          )}
        </nav>
      </div>
    </>
  );
}
