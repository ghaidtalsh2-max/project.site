'use client';

import React, { useState } from 'react';
import { useJourney } from '@/context/JourneyContext';
import { useI18n } from '@/context/I18nContext';
import { Button, Card } from '@/components/ui';
import { Sparkles, ArrowRight, ArrowLeft, Send, Plane, AlertCircle } from 'lucide-react';

export function JourneyInput() {
  const { t, isRTL } = useI18n();
  const { submitTravelPrompt, isAnalyzing, generalError } = useJourney();
  const [inputText, setInputText] = useState('');

  const sampleScenarios = [
    t.hero.sample1,
    t.hero.sample2,
    t.hero.sample3,
  ];

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() || isAnalyzing) return;
    await submitTravelPrompt(inputText);
  };

  const handleSelectSample = (sample: string) => {
    setInputText(sample);
    submitTravelPrompt(sample);
  };

  return (
    <div className="w-full max-w-3xl mx-auto text-center relative z-10 px-4 py-8 sm:py-12">
      {/* Hero Badge */}
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-wasl-pink-300/40 dark:border-wasl-pink-700/40 bg-wasl-pink-50/80 dark:bg-wasl-pink-950/40 backdrop-blur-md text-wasl-pink-700 dark:text-wasl-pink-300 text-xs font-semibold mb-6 shadow-sm">
        <Sparkles className="w-3.5 h-3.5 text-wasl-pink-500 animate-pulse" />
        <span>{t.hero.badge}</span>
      </div>

      {/* Main Heading */}
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-wasl-navy-950 dark:text-white leading-[1.15] mb-4">
        {t.hero.titlePrefix}{' '}
        <span className="bg-gradient-to-r from-wasl-pink-500 via-purple-500 to-wasl-lavender-500 bg-clip-text text-transparent">
          {t.hero.titleHighlight}
        </span>
      </h1>

      {/* Subtitle */}
      <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8 font-normal leading-relaxed">
        {t.hero.subtitle}
      </p>

      {/* Input Form Card */}
      <Card className="p-2.5 sm:p-3 max-w-2xl mx-auto shadow-glow border-wasl-pink-200/50 dark:border-wasl-pink-900/40 bg-white/90 dark:bg-wasl-navy-900/90">
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div className="relative">
            <textarea
              rows={3}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={t.hero.inputPlaceholder}
              disabled={isAnalyzing}
              className="w-full px-4 py-3 text-sm sm:text-base text-wasl-navy-900 dark:text-white bg-transparent border-0 focus:ring-0 resize-none placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit();
                }
              }}
            />
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-white/5 px-2">
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <Plane className="w-3.5 h-3.5 text-wasl-pink-500" />
              <span>{isRTL ? 'تحليل ذكي فوري' : 'AI-Powered Extraction'}</span>
            </div>

            <Button
              type="submit"
              size="md"
              isLoading={isAnalyzing}
              disabled={!inputText.trim()}
              className="px-6 font-semibold"
            >
              {isAnalyzing ? (
                t.hero.analyzingBtn
              ) : (
                <span className="inline-flex items-center gap-2">
                  <span>{t.hero.submitBtn}</span>
                  {isRTL ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                </span>
              )}
            </Button>
          </div>
        </form>
      </Card>

      {/* Error banner if something went wrong */}
      {generalError && (
        <div className="mt-4 max-w-2xl mx-auto p-4 rounded-xl border border-red-200 dark:border-red-800/50 bg-red-50/80 dark:bg-red-950/30 text-red-700 dark:text-red-300 text-xs sm:text-sm text-start flex items-start gap-3">
          <AlertCircle className="w-5 h-5 flex-shrink-0 text-red-500 mt-0.5" />
          <div>
            <span className="font-semibold">{isRTL ? 'تنبيه: ' : 'Notice: '}</span>
            {generalError}
          </div>
        </div>
      )}

      {/* Quick Example Scenarios */}
      <div className="mt-8 text-center">
        <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
          {t.hero.quickExamplesLabel}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto">
          {sampleScenarios.map((sample, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSelectSample(sample)}
              disabled={isAnalyzing}
              className="text-xs px-3.5 py-1.5 rounded-full border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-wasl-navy-900/60 hover:bg-wasl-pink-50 dark:hover:bg-wasl-pink-950/30 hover:border-wasl-pink-300 dark:hover:border-wasl-pink-700 text-gray-700 dark:text-gray-300 transition-all duration-200 text-start"
            >
              ✨ {sample}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
