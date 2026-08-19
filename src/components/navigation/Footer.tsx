'use client';

import React from 'react';
import { useI18n } from '@/context/I18nContext';
import { Compass, ShieldCheck, Heart } from 'lucide-react';

export function Footer() {
  const { t, isRTL } = useI18n();

  return (
    <footer className="w-full relative z-10 border-t border-gray-200/60 dark:border-white/10 bg-white/40 dark:bg-wasl-navy-950/60 backdrop-blur-xl mt-20 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand & Mission */}
          <div className="flex items-center gap-3 text-center md:text-start">
            <div className="w-9 h-9 rounded-xl bg-wasl-navy-900 text-wasl-pink-400 flex items-center justify-center shadow-sm">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <span className="font-display font-bold text-lg text-wasl-navy-900 dark:text-white">
                {t.brand.name}
              </span>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {t.footer.builtFor}
              </p>
            </div>
          </div>

          {/* Privacy Notice */}
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/40 text-emerald-800 dark:text-emerald-300 text-xs">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
            <span>{t.footer.privacyNotice}</span>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-gray-100 dark:border-white/5 text-center text-xs text-gray-400">
          <p>{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
