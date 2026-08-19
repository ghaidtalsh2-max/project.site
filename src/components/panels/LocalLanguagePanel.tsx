'use client';

import React, { useState, useEffect } from 'react';
import { useJourney } from '@/context/JourneyContext';
import { useI18n } from '@/context/I18nContext';
import { Card, Badge, Button } from '@/components/ui';
import {
  Volume2,
  Languages,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Info,
  RefreshCw,
  AlertCircle,
} from 'lucide-react';
import { LanguagePhrase } from '@/types';

export function LocalLanguagePanel() {
  const {
    languageData,
    isLoadingLanguage,
    languageError,
    fetchLocalLanguage,
    intent,
  } = useJourney();
  const { t, isRTL } = useI18n();
  const [selectedSituationIndex, setSelectedSituationIndex] = useState<number>(0);
  const [playingPhrase, setPlayingPhrase] = useState<string | null>(null);

  useEffect(() => {
    if (!languageData && !isLoadingLanguage) {
      fetchLocalLanguage();
    }
  }, [languageData, isLoadingLanguage, fetchLocalLanguage]);

  // Audio Speech Synthesizer using Web Speech API
  const handleSpeak = (phrase: LanguagePhrase) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    window.speechSynthesis.cancel(); // Stop ongoing speech

    const textToSpeak = phrase.expression || phrase.transliteration;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);

    // Try detecting appropriate destination voice/language
    const langCode = intent?.destination?.countryCode?.toLowerCase() || 'ja';
    utterance.lang = langCode === 'jp' ? 'ja-JP' : langCode === 'tr' ? 'tr-TR' : langCode === 'sa' ? 'ar-SA' : 'en-US';
    utterance.rate = 0.9;

    setPlayingPhrase(phrase.expression);
    utterance.onend = () => setPlayingPhrase(null);
    utterance.onerror = () => setPlayingPhrase(null);

    window.speechSynthesis.speak(utterance);
  };

  const getRegisterBadgeVariant = (register: string) => {
    switch (register) {
      case 'polite':
        return 'sage';
      case 'casual':
        return 'lavender';
      case 'formal':
        return 'navy';
      case 'honorific':
        return 'gold';
      default:
        return 'pink';
    }
  };

  const getRegisterLabel = (register: string) => {
    switch (register) {
      case 'polite':
        return t.localLanguage.politeRegister;
      case 'casual':
        return t.localLanguage.casualRegister;
      case 'formal':
        return t.localLanguage.formalRegister;
      case 'honorific':
        return t.localLanguage.honorificRegister;
      default:
        return register;
    }
  };

  if (isLoadingLanguage) {
    return (
      <div className="space-y-6 animate-pulse py-6">
        <div className="h-8 bg-gray-200 dark:bg-wasl-navy-800 rounded-xl w-1/3" />
        <div className="h-4 bg-gray-200 dark:bg-wasl-navy-800 rounded w-2/3" />
        <div className="flex gap-2">
          <div className="h-10 w-28 bg-gray-200 dark:bg-wasl-navy-800 rounded-xl" />
          <div className="h-10 w-28 bg-gray-200 dark:bg-wasl-navy-800 rounded-xl" />
          <div className="h-10 w-28 bg-gray-200 dark:bg-wasl-navy-800 rounded-xl" />
        </div>
        <div className="h-64 bg-gray-200 dark:bg-wasl-navy-800 rounded-2xl" />
      </div>
    );
  }

  if (languageError && !languageData) {
    return (
      <Card className="p-8 text-center border-red-200 dark:border-red-900/50 bg-red-50/50 dark:bg-red-950/20">
        <AlertCircle className="w-10 h-10 text-red-500 mx-auto mb-3" />
        <h3 className="text-lg font-bold text-red-700 dark:text-red-300 mb-2">
          {isRTL ? 'تعذر تحميل إرشادات اللغة' : 'Unable to Load Local Language'}
        </h3>
        <p className="text-xs sm:text-sm text-red-600/90 dark:text-red-400 mb-6 max-w-md mx-auto">
          {languageError}
        </p>
        <Button size="sm" variant="outline" onClick={() => fetchLocalLanguage(undefined, true)}>
          <RefreshCw className="w-4 h-4 mr-2" />
          {isRTL ? 'إعادة المحاولة' : 'Retry'}
        </Button>
      </Card>
    );
  }

  if (!languageData) return null;

  const currentSituation = languageData.situations?.[selectedSituationIndex] || languageData.situations?.[0];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <Badge variant="lavender">{t.localLanguage.badge}</Badge>
            <span className="text-xs text-gray-500 font-semibold font-mono">
              {languageData.languageName}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-wasl-navy-900 dark:text-white">
            {t.localLanguage.title}
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {languageData.overview || t.localLanguage.subtitle}
          </p>
        </div>

        <Button
          size="sm"
          variant="outline"
          onClick={() => fetchLocalLanguage(undefined, true)}
          className="self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
          <span>{isRTL ? 'تحديث العبارات' : 'Refresh Phrases'}</span>
        </Button>
      </div>

      {/* Situations Filter Tabs */}
      {languageData.situations && languageData.situations.length > 0 && (
        <div className="flex flex-wrap gap-2 pb-2 border-b border-gray-100 dark:border-white/10">
          {languageData.situations.map((sit, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedSituationIndex(idx)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                selectedSituationIndex === idx
                  ? 'bg-wasl-pink-500 text-white shadow-sm'
                  : 'bg-white/80 dark:bg-wasl-navy-800/80 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-wasl-navy-700 border border-gray-200 dark:border-white/10'
              }`}
            >
              {sit.title || sit.situation}
            </button>
          ))}
        </div>
      )}

      {/* Current Situation Phrase Cards */}
      {currentSituation && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {currentSituation.phrases?.map((phrase, pIdx) => {
              const isSpeaking = playingPhrase === phrase.expression;
              return (
                <Card
                  key={pIdx}
                  className="p-6 space-y-4 border-gray-200/80 dark:border-white/10 hover:border-wasl-pink-300 dark:hover:border-wasl-pink-700 transition-all shadow-sm"
                >
                  {/* Top: Expression + Audio Button + Register */}
                  <div className="flex items-start justify-between gap-3 border-b border-gray-100 dark:border-white/5 pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xl sm:text-2xl font-bold text-wasl-navy-950 dark:text-white">
                          {phrase.expression}
                        </span>
                        <button
                          onClick={() => handleSpeak(phrase)}
                          className={`p-1.5 rounded-full transition-colors ${
                            isSpeaking
                              ? 'bg-wasl-pink-500 text-white animate-pulse'
                              : 'bg-gray-100 dark:bg-wasl-navy-800 text-gray-600 dark:text-gray-300 hover:bg-wasl-pink-100 hover:text-wasl-pink-600'
                          }`}
                          title={t.localLanguage.listenBtn}
                          aria-label="Listen to pronunciation"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>

                      <span className="text-xs sm:text-sm font-mono text-wasl-pink-600 dark:text-wasl-pink-400 block mt-0.5">
                        🗣️ {phrase.transliteration}
                      </span>
                    </div>

                    <Badge variant={getRegisterBadgeVariant(phrase.register)}>
                      {getRegisterLabel(phrase.register)}
                    </Badge>
                  </div>

                  {/* Meaning */}
                  <div>
                    <span className="text-xs font-semibold text-gray-400 block mb-0.5">
                      {t.localLanguage.meaningLabel}
                    </span>
                    <p className="text-sm font-bold text-wasl-navy-900 dark:text-gray-100">
                      {phrase.meaning}
                    </p>
                  </div>

                  {/* When to use vs When not to use */}
                  <div className="space-y-2 pt-1">
                    <div className="flex items-start gap-2 text-xs text-emerald-800 dark:text-emerald-300 bg-emerald-50/60 dark:bg-emerald-950/20 p-2.5 rounded-xl border border-emerald-100 dark:border-emerald-900/30">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold">{t.localLanguage.whenToUseLabel} </span>
                        <span>{phrase.whenToUse}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2 text-xs text-rose-800 dark:text-rose-300 bg-rose-50/60 dark:bg-rose-950/20 p-2.5 rounded-xl border border-rose-100 dark:border-rose-900/30">
                      <AlertTriangle className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold">{t.localLanguage.whenNotToUseLabel} </span>
                        <span>{phrase.whenNotToUse}</span>
                      </div>
                    </div>
                  </div>

                  {/* Cultural Why */}
                  {phrase.culturalWhy && (
                    <div className="p-3 rounded-xl bg-gray-50 dark:bg-wasl-navy-800/60 text-xs text-gray-600 dark:text-gray-400">
                      <span className="font-semibold text-purple-600 dark:text-purple-400 block mb-0.5">
                        {t.localLanguage.culturalWhyLabel}
                      </span>
                      {phrase.culturalWhy}
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Linguistic Tips */}
      {languageData.linguisticTips && languageData.linguisticTips.length > 0 && (
        <Card className="p-6 bg-gradient-to-r from-purple-50/50 to-pink-50/50 dark:from-purple-950/20 dark:to-pink-950/20 border-purple-100 dark:border-purple-900/30">
          <h3 className="text-base font-bold text-wasl-navy-900 dark:text-white flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-purple-500" />
            <span>{t.localLanguage.linguisticTipsTitle}</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {languageData.linguisticTips.map((tip, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                <span className="text-purple-500 font-bold mt-0.5">•</span>
                <span>{tip}</span>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
