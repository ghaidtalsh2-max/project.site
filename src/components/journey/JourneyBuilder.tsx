'use client';

import React, { useState } from 'react';
import { useI18n } from '@/context/I18nContext';
import { useJourney } from '@/context/JourneyContext';
import { ChevronDown, Sparkles, ArrowRight, ArrowLeft, Loader2, AlertCircle } from 'lucide-react';

type JourneyType = 'study' | 'work' | 'travel' | 'relocation' | 'visit' | 'other';

const JOURNEY_TYPES: JourneyType[] = ['study', 'work', 'travel', 'relocation', 'visit', 'other'];

const JOURNEY_TYPE_ICONS: Record<JourneyType, string> = {
  study: '🎓',
  work: '💼',
  travel: '✈️',
  relocation: '🏠',
  visit: '👋',
  other: '✨',
};

interface JourneyBuilderProps {
  onBack?: () => void;
}

export function JourneyBuilder({ onBack }: JourneyBuilderProps) {
  const { t, isRTL } = useI18n();
  const { submitTravelPrompt, isAnalyzing, generalError } = useJourney();

  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [journeyType, setJourneyType] = useState<JourneyType | ''>('');
  const [duration, setDuration] = useState('');
  const [showNaturalInput, setShowNaturalInput] = useState(false);
  const [naturalText, setNaturalText] = useState('');

  const canSubmitStructured = from.trim() && to.trim() && journeyType;

  const handleStructuredSubmit = async () => {
    if (!canSubmitStructured) return;
    const prompt = `I am traveling from ${from} to ${to} for ${journeyType}${duration ? `, duration: ${duration}` : ''}.`;
    await submitTravelPrompt(prompt);
  };

  const handleNaturalSubmit = async () => {
    if (!naturalText.trim() || isAnalyzing) return;
    await submitTravelPrompt(naturalText);
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-8 sm:py-12 relative z-10">
      {/* Header */}
      <div className="mb-8 animate-fadeInUp" style={{ animationDelay: '50ms' }}>
        {onBack && (
          <button
            onClick={onBack}
            className={`inline-flex items-center gap-1.5 text-sm text-cosmic-navy/50 dark:text-white/40 hover:text-cosmic-navy dark:hover:text-white transition-colors mb-6`}
          >
            {isRTL ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
            <span>{isRTL ? 'رجوع' : 'Back'}</span>
          </button>
        )}
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-cosmic-navy dark:text-white tracking-tight">
          {t.journeyBuilder.title}
        </h1>
        <p className="mt-2 text-base text-cosmic-navy/55 dark:text-white/45">
          {t.journeyBuilder.subtitle}
        </p>
      </div>

      {/* Structured Form */}
      <div className="space-y-5 animate-fadeInUp" style={{ animationDelay: '150ms' }}>
        {/* From / To */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* From */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-cosmic-navy/50 dark:text-white/40 mb-2">
              {t.journeyBuilder.fromLabel}
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 start-4 flex items-center pointer-events-none text-cosmic-rose">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><polyline points="12 8 8 12 12 16"/><line x1="16" y1="12" x2="8" y2="12"/>
                </svg>
              </span>
              <input
                type="text"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                placeholder={t.journeyBuilder.fromPlaceholder}
                disabled={isAnalyzing}
                className="w-full ps-10 pe-4 py-3.5 rounded-xl border border-cosmic-navy/10 dark:border-white/10 bg-white dark:bg-cosmic-navy/50 text-cosmic-navy dark:text-white placeholder-cosmic-navy/30 dark:placeholder-white/25 text-sm focus:outline-none focus:ring-2 focus:ring-cosmic-rose/40 focus:border-cosmic-rose/50 transition-all"
              />
            </div>
          </div>

          {/* To */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-cosmic-navy/50 dark:text-white/40 mb-2">
              {t.journeyBuilder.toLabel}
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 start-4 flex items-center pointer-events-none text-cosmic-rose">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><polyline points="12 16 16 12 12 8"/><line x1="8" y1="12" x2="16" y2="12"/>
                </svg>
              </span>
              <input
                type="text"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                placeholder={t.journeyBuilder.toPlaceholder}
                disabled={isAnalyzing}
                className="w-full ps-10 pe-4 py-3.5 rounded-xl border border-cosmic-navy/10 dark:border-white/10 bg-white dark:bg-cosmic-navy/50 text-cosmic-navy dark:text-white placeholder-cosmic-navy/30 dark:placeholder-white/25 text-sm focus:outline-none focus:ring-2 focus:ring-cosmic-rose/40 focus:border-cosmic-rose/50 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Journey Type */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-cosmic-navy/50 dark:text-white/40 mb-2">
            {t.journeyBuilder.typeLabel}
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {JOURNEY_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setJourneyType(type)}
                disabled={isAnalyzing}
                className={`flex flex-col items-center gap-1 py-3 px-2 rounded-xl border text-xs font-semibold transition-all duration-200 ${
                  journeyType === type
                    ? 'border-cosmic-rose bg-cosmic-rose/10 dark:bg-cosmic-rose/15 text-cosmic-rose dark:text-[#F5A7C6] shadow-glow'
                    : 'border-cosmic-navy/10 dark:border-white/10 bg-white dark:bg-cosmic-navy/30 text-cosmic-navy/60 dark:text-white/50 hover:border-cosmic-rose/40 hover:bg-cosmic-rose/5'
                }`}
              >
                <span className="text-lg">{JOURNEY_TYPE_ICONS[type]}</span>
                <span>{t.journeyBuilder.types[type]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Duration */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-cosmic-navy/50 dark:text-white/40 mb-2">
            {t.journeyBuilder.durationLabel}
          </label>
          <input
            type="text"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            placeholder={t.journeyBuilder.durationPlaceholder}
            disabled={isAnalyzing}
            className="w-full px-4 py-3.5 rounded-xl border border-cosmic-navy/10 dark:border-white/10 bg-white dark:bg-cosmic-navy/50 text-cosmic-navy dark:text-white placeholder-cosmic-navy/30 dark:placeholder-white/25 text-sm focus:outline-none focus:ring-2 focus:ring-cosmic-rose/40 focus:border-cosmic-rose/50 transition-all"
          />
        </div>

        {/* Submit Button */}
        <button
          type="button"
          onClick={handleStructuredSubmit}
          disabled={!canSubmitStructured || isAnalyzing}
          className={`w-full py-4 rounded-xl font-bold text-base transition-all duration-300 flex items-center justify-center gap-3 ${
            canSubmitStructured && !isAnalyzing
              ? 'text-white hover:scale-[1.02] hover:shadow-glow-lg active:scale-[0.98]'
              : 'bg-cosmic-navy/8 dark:bg-white/5 text-cosmic-navy/30 dark:text-white/20 cursor-not-allowed'
          }`}
          style={canSubmitStructured && !isAnalyzing ? {
            background: 'linear-gradient(135deg, #E65F91 0%, #8067C7 100%)',
            boxShadow: '0 8px 24px -8px rgba(230,95,145,0.45)',
          } : {}}
          id="journey-builder-continue"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>{t.journeyBuilder.naturalInputAnalyzing}</span>
            </>
          ) : (
            <>
              <span>{t.journeyBuilder.continueBtn}</span>
              {isRTL ? <ArrowLeft className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
            </>
          )}
        </button>

        {/* Error */}
        {generalError && (
          <div className="flex items-start gap-3 p-4 rounded-xl border border-red-200 dark:border-red-800/40 bg-red-50/80 dark:bg-red-950/20 text-red-700 dark:text-red-300 text-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <span>{generalError}</span>
          </div>
        )}
      </div>

      {/* Divider + Natural Input Toggle */}
      <div className="mt-8 animate-fadeInUp" style={{ animationDelay: '300ms' }}>
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 h-px bg-cosmic-navy/10 dark:bg-white/8" />
          <span className="text-xs font-medium text-cosmic-navy/40 dark:text-white/30 uppercase tracking-wider">
            {t.journeyBuilder.orSeparator}
          </span>
          <div className="flex-1 h-px bg-cosmic-navy/10 dark:bg-white/8" />
        </div>

        <button
          type="button"
          onClick={() => setShowNaturalInput(!showNaturalInput)}
          className="w-full flex items-center justify-between px-5 py-4 rounded-xl border border-cosmic-navy/10 dark:border-white/10 bg-white/60 dark:bg-cosmic-navy/20 hover:border-cosmic-rose/30 hover:bg-cosmic-rose/4 transition-all duration-200 group"
          id="natural-input-toggle"
        >
          <div className="flex items-center gap-3">
            <Sparkles className="w-4 h-4 text-cosmic-rose" />
            <span className="text-sm font-semibold text-cosmic-navy/70 dark:text-white/60 group-hover:text-cosmic-navy dark:group-hover:text-white transition-colors">
              {t.journeyBuilder.naturalInputCta}
            </span>
          </div>
          <ChevronDown
            className={`w-4 h-4 text-cosmic-navy/40 dark:text-white/30 transition-transform duration-300 ${showNaturalInput ? 'rotate-180' : ''}`}
          />
        </button>

        {showNaturalInput && (
          <div className="mt-3 animate-slideDown">
            <div className="rounded-xl border border-cosmic-navy/10 dark:border-white/10 bg-white dark:bg-cosmic-navy/40 overflow-hidden">
              <textarea
                rows={3}
                value={naturalText}
                onChange={(e) => setNaturalText(e.target.value)}
                placeholder={t.journeyBuilder.naturalInputPlaceholder}
                disabled={isAnalyzing}
                className="w-full px-4 pt-4 pb-2 text-sm text-cosmic-navy dark:text-white bg-transparent placeholder-cosmic-navy/30 dark:placeholder-white/25 resize-none focus:outline-none"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleNaturalSubmit();
                  }
                }}
              />
              <div className="flex justify-end px-3 pb-3">
                <button
                  type="button"
                  onClick={handleNaturalSubmit}
                  disabled={!naturalText.trim() || isAnalyzing}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{ background: 'linear-gradient(135deg, #E65F91, #8067C7)' }}
                  id="natural-input-submit"
                >
                  {isAnalyzing ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {isAnalyzing
                      ? t.journeyBuilder.naturalInputAnalyzing
                      : t.journeyBuilder.naturalInputBtn}
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
