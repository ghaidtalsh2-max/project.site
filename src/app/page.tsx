'use client';

import React, { useState } from 'react';
import { useJourney } from '@/context/JourneyContext';
import WorldBackground from '@/components/background/WorldBackground';
import { LandingGlobe } from '@/components/landing/LandingGlobe';
import { JourneyBuilder } from '@/components/journey/JourneyBuilder';
import { ClarificationStep } from '@/components/journey/ClarificationStep';
import { FlightTransitionOverlay } from '@/components/journey/FlightTransitionOverlay';
import { JourneyDashboard } from '@/components/journey/JourneyDashboard';
import { FloatingAssistant } from '@/components/ai/FloatingAssistant';

export default function HomePage() {
  const { mode, intent } = useJourney();
  const [isBuilding, setIsBuilding] = useState(false);

  return (
    <div className="relative w-full flex-1 flex flex-col justify-center items-center overflow-hidden min-h-[calc(100vh-3.5rem)]">
      {/* Background canvas for non-landing modes */}
      {mode !== 'idle' && (
        <WorldBackground
          origin={intent?.origin?.coordinates}
          destination={intent?.destination?.coordinates}
          mode={mode}
        />
      )}

      {/* State Machine View Flow */}
      <div className="w-full flex-1 flex flex-col justify-center items-center">
        {/* Landing Globe screen */}
        {mode === 'idle' && !isBuilding && (
          <LandingGlobe onStartJourney={() => setIsBuilding(true)} />
        )}

        {/* Journey Builder modal / setup form */}
        {mode === 'idle' && isBuilding && (
          <div className="w-full max-w-4xl mx-auto px-4 py-8 relative z-10">
            <button
              onClick={() => setIsBuilding(false)}
              className="mb-4 text-xs font-semibold text-cosmic-navy/50 dark:text-white/40 hover:text-cosmic-rose transition-colors"
            >
              ← Back to landing
            </button>
            <JourneyBuilder />
          </div>
        )}

        {/* Analyzing / Clarification step */}
        {(mode === 'analyzing' || mode === 'clarifying' || mode === 'destination_confirmed') && (
          <div className="w-full max-w-2xl mx-auto px-4 py-8 relative z-10">
            <ClarificationStep />
          </div>
        )}

        {/* Flight Transition Overlay */}
        {mode === 'traveling' && <FlightTransitionOverlay />}

        {/* Journey Dashboard */}
        {mode === 'arrived' && <JourneyDashboard />}
      </div>

      {/* Floating AI Assistant (Side drawer) */}
      <FloatingAssistant />
    </div>
  );
}
