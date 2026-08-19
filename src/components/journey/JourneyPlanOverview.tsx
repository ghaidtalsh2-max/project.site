'use client';

import React from 'react';
import { useJourney } from '@/context/JourneyContext';
import { useI18n } from '@/context/I18nContext';
import { Card, Badge } from '@/components/ui';
import { CheckCircle2, Circle, Clock, Sparkles, AlertCircle, Bookmark, Compass } from 'lucide-react';

export function JourneyPlanOverview() {
  const { intent, checklistState, toggleChecklistItem } = useJourney();
  const { t, isRTL } = useI18n();

  if (!intent || !intent.journeyPlan) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">{t.journeyPlan.emptyState}</p>
      </div>
    );
  }

  const { journeyPlan } = intent;
  const checklist = journeyPlan.checklist || [];

  const completedCount = checklist.filter((item) => checklistState[item.id]).length;
  const totalCount = checklist.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Hero Overview Card */}
      <Card className="p-6 sm:p-8 bg-gradient-to-br from-white/90 via-white/80 to-dest-gradient1 dark:from-wasl-navy-900/90 dark:via-wasl-navy-900/80 dark:to-dest-gradient2 border-dest-border shadow-glow">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-gray-100 dark:border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="pink">
                {journeyPlan.countryName || intent.destination?.country}
              </Badge>
              {journeyPlan.countryCode && (
                <span className="text-xs font-mono font-bold text-gray-500 uppercase">
                  {journeyPlan.countryCode}
                </span>
              )}
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-wasl-navy-950 dark:text-white">
              {journeyPlan.destinationName || intent.destination?.name}
            </h2>
            <p className="text-sm sm:text-base font-medium text-wasl-pink-600 dark:text-wasl-pink-400 mt-1">
              {journeyPlan.tagline || (isRTL ? 'رحلتك المخصصة للانتقال والاستقرار' : 'Your Personalized Relocation Journey')}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-4 py-2 rounded-2xl bg-white/80 dark:bg-wasl-navy-800/80 border border-gray-200 dark:border-white/10 text-center">
              <span className="text-xs text-gray-400 block">{t.flight.durationLabel}</span>
              <span className="text-sm font-bold text-wasl-navy-900 dark:text-white">
                {intent.duration || '1 Year'}
              </span>
            </div>

            <div className="px-4 py-2 rounded-2xl bg-white/80 dark:bg-wasl-navy-800/80 border border-gray-200 dark:border-white/10 text-center">
              <span className="text-xs text-gray-400 block">{t.flight.personaLabel}</span>
              <span className="text-sm font-bold text-wasl-navy-900 dark:text-white">
                {intent.persona || 'Expat / Student'}
              </span>
            </div>
          </div>
        </div>

        <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 pt-6 leading-relaxed">
          {journeyPlan.overview || intent.summary}
        </p>
      </Card>

      {/* Grid: Key Phases & Arrival Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Timeline Milestones */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-wasl-pink-500" />
            <h3 className="text-lg sm:text-xl font-display font-bold text-wasl-navy-900 dark:text-white">
              {t.journeyPlan.phasesTitle}
            </h3>
          </div>

          <div className="space-y-4 relative before:absolute before:inset-0 before:left-3.5 before:rtl:left-auto before:rtl:right-3.5 before:w-0.5 before:bg-gray-200 dark:before:bg-wasl-navy-700">
            {journeyPlan.keyPhases?.map((phase, idx) => (
              <div key={idx} className="relative pl-9 rtl:pl-0 rtl:pr-9">
                {/* Milestone Node */}
                <div className="absolute left-1 rtl:left-auto rtl:right-1 top-1.5 w-5 h-5 rounded-full bg-white dark:bg-wasl-navy-900 border-2 border-wasl-pink-500 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-wasl-pink-500" />
                </div>

                <Card className="p-5 hover:border-wasl-pink-300 dark:hover:border-wasl-pink-700 transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                    <h4 className="font-bold text-base text-wasl-navy-900 dark:text-white">
                      {phase.phase}
                    </h4>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-gray-100 dark:bg-wasl-navy-800 text-gray-600 dark:text-gray-300 w-fit">
                      {phase.timing}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mb-3">
                    {phase.description}
                  </p>

                  {phase.tips && phase.tips.length > 0 && (
                    <div className="pt-2 border-t border-gray-100 dark:border-white/5 space-y-1.5">
                      <span className="text-[11px] font-semibold text-wasl-pink-600 dark:text-wasl-pink-400 block uppercase tracking-wide">
                        {t.journeyPlan.tipsLabel}
                      </span>
                      {phase.tips.map((tip, tIdx) => (
                        <div key={tIdx} className="text-xs text-gray-600 dark:text-gray-400 flex items-start gap-2">
                          <span className="text-wasl-pink-500 mt-0.5">•</span>
                          <span>{tip}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Arrival Checklist */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              <h3 className="text-lg sm:text-xl font-display font-bold text-wasl-navy-900 dark:text-white">
                {t.journeyPlan.checklistTitle}
              </h3>
            </div>

            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
              {completedCount}/{totalCount}
            </span>
          </div>

          <Card className="p-5">
            {/* Progress Bar */}
            <div className="mb-5">
              <div className="flex justify-between text-xs font-semibold mb-1.5 text-gray-600 dark:text-gray-300">
                <span>{isRTL ? 'نسبة الإنجاز' : 'Progress'}</span>
                <span>{progressPercent}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-gray-100 dark:bg-wasl-navy-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-300 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Checklist Items */}
            <div className="space-y-3">
              {checklist.map((item) => {
                const isChecked = !!checklistState[item.id];
                const priorityVariant =
                  item.priority === 'urgent' ? 'danger' : item.priority === 'recommended' ? 'gold' : 'sage';
                const priorityLabel =
                  item.priority === 'urgent'
                    ? t.journeyPlan.urgentBadge
                    : item.priority === 'recommended'
                    ? t.journeyPlan.recommendedBadge
                    : t.journeyPlan.optionalBadge;

                return (
                  <div
                    key={item.id}
                    onClick={() => toggleChecklistItem(item.id)}
                    className={`flex items-start gap-3 p-3 rounded-xl border transition-all duration-200 cursor-pointer ${
                      isChecked
                        ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/40'
                        : 'bg-white dark:bg-wasl-navy-800/40 border-gray-100 dark:border-white/5 hover:border-gray-300 dark:hover:border-white/20'
                    }`}
                  >
                    <button
                      type="button"
                      className="mt-0.5 text-emerald-500 focus:outline-none flex-shrink-0"
                    >
                      {isChecked ? (
                        <CheckCircle2 className="w-5 h-5 fill-emerald-500 text-white dark:text-wasl-navy-900" />
                      ) : (
                        <Circle className="w-5 h-5 text-gray-300 dark:text-gray-600" />
                      )}
                    </button>

                    <div className="flex-1">
                      <p
                        className={`text-xs sm:text-sm font-medium ${
                          isChecked
                            ? 'line-through text-gray-400 dark:text-gray-500'
                            : 'text-wasl-navy-900 dark:text-white'
                        }`}
                      >
                        {item.item}
                      </p>

                      <div className="flex items-center gap-2 mt-1.5">
                        <Badge variant={priorityVariant} className="text-[10px] py-0">
                          {priorityLabel}
                        </Badge>
                        {item.category && (
                          <span className="text-[10px] text-gray-400">
                            {item.category}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
