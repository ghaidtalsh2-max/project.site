'use client';

import React, { useState } from 'react';
import { useI18n } from '@/context/I18nContext';
import { useJourney } from '@/context/JourneyContext';
import { Globe2, Copy, Volume2, Loader2, AlertCircle, Check, ArrowRight } from 'lucide-react';

interface TranslationResult {
  translation: string;
  pronunciation: string;
  tone: string;
  context: string;
  targetLanguage: string;
}

export function TranslatorPanel() {
  const { t, isRTL } = useI18n();
  const { intent } = useJourney();

  const [input, setInput] = useState('');
  const [result, setResult] = useState<TranslationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const destination = intent?.destination?.city || intent?.destination?.country || intent?.destination?.name || '';

  if (!destination) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center animate-fadeInUp">
        <Globe2 className="w-12 h-12 text-cosmic-navy/20 dark:text-white/15 mb-4" />
        <p className="text-sm text-cosmic-navy/45 dark:text-white/35 max-w-xs">
          {t.translator.noDestinationMsg}
        </p>
      </div>
    );
  }

  const handleTranslate = async () => {
    if (!input.trim() || isLoading) return;
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: input.trim(),
          destination,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Translation failed');
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Translation failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (!result?.translation) return;
    navigator.clipboard.writeText(result.translation);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleListen = () => {
    if (!result?.translation) return;
    const utterance = new SpeechSynthesisUtterance(result.translation);
    utterance.lang = result.targetLanguage || 'ja-JP';
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="space-y-6 max-w-2xl animate-fadeInUp">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Globe2 className="w-5 h-5 text-cosmic-rose" />
          <h2 className="text-xl font-display font-bold text-cosmic-navy dark:text-white">
            {t.translator.title}
          </h2>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide bg-cosmic-rose/10 text-cosmic-rose border border-cosmic-rose/20">
            {destination}
          </span>
        </div>
        <p className="text-sm text-cosmic-navy/50 dark:text-white/40">
          {t.translator.subtitle}
        </p>
      </div>

      {/* Input Area */}
      <div className="rounded-2xl border border-cosmic-navy/10 dark:border-white/10 bg-white dark:bg-cosmic-navy/30 overflow-hidden">
        <textarea
          rows={3}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.translator.inputPlaceholder}
          disabled={isLoading}
          className="w-full px-5 pt-4 pb-2 text-sm text-cosmic-navy dark:text-white bg-transparent placeholder-cosmic-navy/30 dark:placeholder-white/25 resize-none focus:outline-none leading-relaxed"
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleTranslate();
            }
          }}
          id="translator-input"
        />

        <div className="flex items-center justify-between px-4 pb-3 pt-1 border-t border-cosmic-navy/5 dark:border-white/5">
          <div className="flex items-center gap-2 text-xs text-cosmic-navy/35 dark:text-white/30">
            <span className="font-semibold">
              {isRTL ? 'العربية' : 'Your language'}
            </span>
            <ArrowRight className="w-3.5 h-3.5 rtl-flip" />
            <span className="font-semibold text-cosmic-rose">
              {destination}
            </span>
          </div>

          <button
            onClick={handleTranslate}
            disabled={!input.trim() || isLoading}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-white transition-all disabled:opacity-35 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
            style={{ background: 'linear-gradient(135deg, #E65F91, #8067C7)' }}
            id="translate-btn"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>{t.translator.translatingBtn}</span>
              </>
            ) : (
              <>
                <Globe2 className="w-3.5 h-3.5" />
                <span>{t.translator.translateBtn}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-start gap-3 p-4 rounded-xl border border-red-200 dark:border-red-800/40 bg-red-50/60 dark:bg-red-950/15 text-red-700 dark:text-red-300 text-sm">
          <AlertCircle className="w-4.5 h-4.5 flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Result */}
      {result && (
        <div className="rounded-2xl border border-cosmic-navy/10 dark:border-white/10 overflow-hidden animate-fadeInUp bg-white/80 dark:bg-cosmic-navy/20">
          {/* Translation */}
          <div className="px-5 py-4 border-b border-cosmic-navy/6 dark:border-white/6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-cosmic-navy/40 dark:text-white/35">
                {t.translator.translationLabel}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleListen}
                  className="p-1.5 rounded-lg text-cosmic-navy/50 dark:text-white/40 hover:bg-cosmic-rose/10 hover:text-cosmic-rose transition-all"
                  title={t.translator.listenBtn}
                  id="translator-listen"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-cosmic-navy/50 dark:text-white/40 hover:bg-cosmic-rose/10 hover:text-cosmic-rose transition-all"
                  id="translator-copy"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? t.translator.copiedMsg : t.translator.copyBtn}</span>
                </button>
              </div>
            </div>
            <p className="text-2xl sm:text-3xl font-display font-bold text-cosmic-navy dark:text-white leading-snug">
              {result.translation}
            </p>
          </div>

          {/* Pronunciation */}
          <div className="px-5 py-3 border-b border-cosmic-navy/6 dark:border-white/6">
            <span className="text-xs font-bold uppercase tracking-wider text-cosmic-navy/35 dark:text-white/30 block mb-1">
              {t.translator.pronunciationLabel}
            </span>
            <p className="text-sm font-mono text-cosmic-rose dark:text-[#F5A7C6]">
              {result.pronunciation}
            </p>
          </div>

          {/* Tone */}
          <div className="px-5 py-3 border-b border-cosmic-navy/6 dark:border-white/6">
            <span className="text-xs font-bold uppercase tracking-wider text-cosmic-navy/35 dark:text-white/30 block mb-1">
              {t.translator.toneLabel}
            </span>
            <p className="text-sm text-cosmic-navy/65 dark:text-white/55">
              {result.tone}
            </p>
          </div>

          {/* Context */}
          <div className="px-5 py-4">
            <span className="text-xs font-bold uppercase tracking-wider text-cosmic-navy/35 dark:text-white/30 block mb-1">
              {t.translator.contextLabel}
            </span>
            <p className="text-sm text-cosmic-navy/65 dark:text-white/55 leading-relaxed">
              {result.context}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
