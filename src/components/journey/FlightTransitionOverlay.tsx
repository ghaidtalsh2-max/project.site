'use client';

import React from 'react';
import { useJourney } from '@/context/JourneyContext';
import { useI18n } from '@/context/I18nContext';
import { Plane, Compass, Sparkles } from 'lucide-react';

export function FlightTransitionOverlay() {
  const { intent } = useJourney();
  const { t, isRTL } = useI18n();

  if (!intent) return null;

  const originName = intent.origin?.city || intent.origin?.country || intent.origin?.name || (isRTL ? 'الرياض' : 'Riyadh');
  const destName = intent.destination?.city || intent.destination?.country || intent.destination?.name || (isRTL ? 'طوكيو' : 'Tokyo');

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-wasl-navy-950/40 backdrop-blur-md animate-fadeIn">
      <div className="text-center p-8 max-w-md mx-4 rounded-3xl border border-white/10 bg-wasl-navy-900/90 text-white shadow-2xl backdrop-blur-2xl">
        {/* Animated Radar / Flight Icon */}
        <div className="relative w-20 h-20 mx-auto mb-6 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-wasl-pink-500/40 animate-ping" />
          <div className="absolute inset-2 rounded-full border border-dest-accent/60 animate-pulse" />
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-wasl-pink-500 to-dest-accent flex items-center justify-center shadow-glow">
            <Plane className="w-6 h-6 text-white transform -rotate-45 animate-bounce" />
          </div>
        </div>

        {/* Status Text */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-wasl-pink-300 text-xs font-semibold mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{t.flight.travelingTitle}</span>
        </div>

        <h3 className="text-2xl font-display font-bold mb-2">
          {originName} ✈️ {destName}
        </h3>

        <p className="text-xs sm:text-sm text-gray-300 mb-6">
          {t.flight.travelingSubtitle}
        </p>

        {/* Route Progress Bar */}
        <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden relative">
          <div className="h-full bg-gradient-to-r from-wasl-pink-500 via-purple-400 to-dest-accent rounded-full animate-[shimmer_2s_infinite]" />
        </div>
      </div>
    </div>
  );
}
