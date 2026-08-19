'use client';

import React, { useState } from 'react';
import { useJourney } from '@/context/JourneyContext';
import { useI18n } from '@/context/I18nContext';
import { Button, Card, Badge } from '@/components/ui';
import { Plane, HelpCircle, Check, ArrowRight, ArrowLeft, MapPin, User, Calendar } from 'lucide-react';

export function ClarificationStep() {
  const { t, isRTL } = useI18n();
  const { intent, confirmDestination, resetJourney } = useJourney();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [customNotes, setCustomNotes] = useState('');

  if (!intent) return null;

  const handleSelectOption = (questionId: string, option: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: option,
    }));
  };

  const handleConfirm = () => {
    const finalAnswers = { ...answers };
    if (customNotes.trim()) {
      finalAnswers['custom_notes'] = customNotes;
    }
    confirmDestination(finalAnswers);
  };

  return (
    <div className="w-full max-w-3xl mx-auto py-6 sm:py-10 px-4 relative z-10 animate-fadeIn">
      {/* Extracted Intent Summary Card */}
      <Card className="p-6 sm:p-8 border-wasl-pink-200/60 dark:border-wasl-pink-900/40 shadow-glow mb-8 bg-white/90 dark:bg-wasl-navy-900/90">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-gray-100 dark:border-white/10">
          <div>
            <Badge variant="pink" className="mb-2">
              {isRTL ? 'تم استخلاص بيانات الرحلة' : 'Travel Intent Extracted'}
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-wasl-navy-900 dark:text-white">
              {t.clarification.title}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {t.clarification.subtitle}
            </p>
          </div>

          <button
            onClick={resetJourney}
            className="text-xs text-gray-400 hover:text-wasl-pink-500 underline"
          >
            {isRTL ? 'تعديل الإدخال' : 'Edit input'}
          </button>
        </div>

        {/* Extracted Entity Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
          <div className="p-3 rounded-xl bg-gray-50 dark:bg-wasl-navy-800/60 border border-gray-100 dark:border-white/5">
            <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-1">
              <MapPin className="w-3.5 h-3.5 text-wasl-pink-500" />
              <span>{t.flight.originLabel}</span>
            </div>
            <span className="font-semibold text-sm text-wasl-navy-900 dark:text-white">
              {intent.origin?.name || (isRTL ? 'الرياض' : 'Riyadh')}
            </span>
          </div>

          <div className="p-3 rounded-xl bg-wasl-pink-50/50 dark:bg-wasl-pink-950/30 border border-wasl-pink-100 dark:border-wasl-pink-900/30">
            <div className="flex items-center gap-1.5 text-xs text-wasl-pink-600 dark:text-wasl-pink-400 mb-1">
              <Plane className="w-3.5 h-3.5" />
              <span>{t.flight.destLabel}</span>
            </div>
            <span className="font-bold text-sm text-wasl-pink-700 dark:text-wasl-pink-300">
              {intent.destination?.name || (isRTL ? 'اليابان' : 'Japan')}
            </span>
          </div>

          <div className="p-3 rounded-xl bg-gray-50 dark:bg-wasl-navy-800/60 border border-gray-100 dark:border-white/5">
            <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-1">
              <User className="w-3.5 h-3.5 text-purple-500" />
              <span>{t.flight.personaLabel}</span>
            </div>
            <span className="font-semibold text-sm text-wasl-navy-900 dark:text-white truncate block">
              {intent.persona || (isRTL ? 'طالب' : 'Student')}
            </span>
          </div>

          <div className="p-3 rounded-xl bg-gray-50 dark:bg-wasl-navy-800/60 border border-gray-100 dark:border-white/5">
            <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-1">
              <Calendar className="w-3.5 h-3.5 text-emerald-500" />
              <span>{t.flight.durationLabel}</span>
            </div>
            <span className="font-semibold text-sm text-wasl-navy-900 dark:text-white">
              {intent.duration || (isRTL ? 'سنة واحدة' : '1 Year')}
            </span>
          </div>
        </div>

        {/* Adaptive Questions List */}
        {intent.clarifyingQuestions && intent.clarifyingQuestions.length > 0 && (
          <div className="space-y-6 pt-2">
            {intent.clarifyingQuestions.map((q, qIdx) => (
              <div key={q.id || qIdx} className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-wasl-pink-500 flex-shrink-0" />
                  <h4 className="font-semibold text-sm sm:text-base text-wasl-navy-900 dark:text-white">
                    {q.question}
                  </h4>
                </div>

                <div className="flex flex-wrap gap-2">
                  {q.options?.map((option, optIdx) => {
                    const isSelected = answers[q.id] === option;
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleSelectOption(q.id, option)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 border ${
                          isSelected
                            ? 'bg-wasl-pink-500 text-white border-wasl-pink-500 shadow-sm'
                            : 'bg-white/80 dark:bg-wasl-navy-800/80 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-white/10 hover:border-wasl-pink-300 dark:hover:border-wasl-pink-600'
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                        <span>{option}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Custom Notes Field */}
            <div className="pt-2">
              <input
                type="text"
                value={customNotes}
                onChange={(e) => setCustomNotes(e.target.value)}
                placeholder={t.clarification.customInputPlaceholder}
                className="w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm bg-gray-50/80 dark:bg-wasl-navy-800/80 border border-gray-200 dark:border-white/10 text-wasl-navy-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-wasl-pink-400"
              />
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-6 mt-6 border-t border-gray-100 dark:border-white/10">
          <Button variant="ghost" size="md" onClick={() => confirmDestination({})}>
            {t.clarification.skipBtn}
          </Button>

          <Button variant="primary" size="lg" onClick={handleConfirm} className="w-full sm:w-auto shadow-glow">
            <span className="inline-flex items-center gap-2 font-semibold">
              <span>{t.clarification.confirmBtn}</span>
              {isRTL ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </span>
          </Button>
        </div>
      </Card>
    </div>
  );
}
