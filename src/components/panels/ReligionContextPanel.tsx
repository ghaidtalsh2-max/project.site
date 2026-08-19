'use client';

import React, { useEffect } from 'react';
import { useJourney } from '@/context/JourneyContext';
import { useI18n } from '@/context/I18nContext';
import { Card, Badge, Button } from '@/components/ui';
import {
  Landmark,
  Calendar,
  Utensils,
  BookOpen,
  HelpCircle,
  Sparkles,
  RefreshCw,
  AlertCircle,
  CheckCircle,
} from 'lucide-react';

export function ReligionContextPanel() {
  const {
    religionData,
    isLoadingReligion,
    religionError,
    fetchReligionContext,
  } = useJourney();
  const { t, isRTL } = useI18n();

  useEffect(() => {
    if (!religionData && !isLoadingReligion) {
      fetchReligionContext();
    }
  }, [religionData, isLoadingReligion, fetchReligionContext]);

  if (isLoadingReligion) {
    return (
      <div className="space-y-6 animate-pulse py-6">
        <div className="h-8 bg-gray-200 dark:bg-wasl-navy-800 rounded-xl w-1/3" />
        <div className="h-4 bg-gray-200 dark:bg-wasl-navy-800 rounded w-2/3" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="h-40 bg-gray-200 dark:bg-wasl-navy-800 rounded-2xl" />
          <div className="h-40 bg-gray-200 dark:bg-wasl-navy-800 rounded-2xl" />
        </div>
        <div className="h-56 bg-gray-200 dark:bg-wasl-navy-800 rounded-2xl" />
      </div>
    );
  }

  if (religionError && !religionData) {
    return (
      <Card className="p-8 text-center border-red-200 dark:border-red-900/50 bg-red-50/50 dark:bg-red-950/20">
        <AlertCircle className="w-10 h-10 text-red-500 mx-auto mb-3" />
        <h3 className="text-lg font-bold text-red-700 dark:text-red-300 mb-2">
          {isRTL ? 'تعذر تحميل السياق الديني' : 'Unable to Load Religion Context'}
        </h3>
        <p className="text-xs sm:text-sm text-red-600/90 dark:text-red-400 mb-6 max-w-md mx-auto">
          {religionError}
        </p>
        <Button size="sm" variant="outline" onClick={() => fetchReligionContext(true)}>
          <RefreshCw className="w-4 h-4 mr-2" />
          {isRTL ? 'إعادة المحاولة' : 'Retry'}
        </Button>
      </Card>
    );
  }

  if (!religionData) return null;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <Badge variant="sage">{t.religion.badge}</Badge>
            <span className="text-xs text-gray-500 font-medium">
              {religionData.destination}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-wasl-navy-900 dark:text-white">
            {t.religion.title}
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {religionData.overview || t.religion.subtitle}
          </p>
        </div>

        <Button
          size="sm"
          variant="outline"
          onClick={() => fetchReligionContext(true)}
          className="self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
          <span>{isRTL ? 'تحديث السياق' : 'Refresh Context'}</span>
        </Button>
      </div>

      {/* Grid: Customs, Places of Worship, Dietary, Holidays */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Dietary Practices & Halal Availability */}
        {religionData.dietaryPractices && religionData.dietaryPractices.length > 0 && (
          <Card className="p-6 space-y-4 border-emerald-100 dark:border-emerald-950/40">
            <div className="flex items-center gap-2 border-b border-gray-100 dark:border-white/5 pb-3">
              <Utensils className="w-5 h-5 text-emerald-500" />
              <h3 className="text-base font-bold text-wasl-navy-900 dark:text-white">
                {t.religion.dietaryTitle}
              </h3>
            </div>

            <div className="space-y-3">
              {religionData.dietaryPractices.map((diet, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30"
                >
                  <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 block mb-1">
                    {diet.category}
                  </span>
                  <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                    {diet.availabilityAndAdvice}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Places of Worship & Visiting Etiquette */}
        {religionData.placesOfWorshipEtiquette && religionData.placesOfWorshipEtiquette.length > 0 && (
          <Card className="p-6 space-y-4">
            <div className="flex items-center gap-2 border-b border-gray-100 dark:border-white/5 pb-3">
              <Landmark className="w-5 h-5 text-wasl-pink-500" />
              <h3 className="text-base font-bold text-wasl-navy-900 dark:text-white">
                {t.religion.placesTitle}
              </h3>
            </div>

            <div className="space-y-3">
              {religionData.placesOfWorshipEtiquette.map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-gray-50 dark:bg-wasl-navy-800/60">
                  <span className="text-xs font-bold text-wasl-pink-600 dark:text-wasl-pink-400 block mb-1">
                    {item.rule}
                  </span>
                  <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                    {item.details}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Observances & Holidays Affecting Travel */}
        {religionData.observancesAndHolidays && religionData.observancesAndHolidays.length > 0 && (
          <Card className="p-6 space-y-4">
            <div className="flex items-center gap-2 border-b border-gray-100 dark:border-white/5 pb-3">
              <Calendar className="w-5 h-5 text-purple-500" />
              <h3 className="text-base font-bold text-wasl-navy-900 dark:text-white">
                {t.religion.holidaysTitle}
              </h3>
            </div>

            <div className="space-y-3">
              {religionData.observancesAndHolidays.map((hol, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-100 dark:border-purple-900/30">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-bold text-purple-800 dark:text-purple-300">
                      {hol.name}
                    </span>
                    {hol.dateOrSeason && (
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-200">
                        {hol.dateOrSeason}
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                    <span className="font-semibold text-gray-900 dark:text-white">{t.religion.dailyImpactLabel} </span>
                    {hol.impactOnDailyLife}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Customs & Social Norms */}
        {religionData.customsAndEtiquette && religionData.customsAndEtiquette.length > 0 && (
          <Card className="p-6 space-y-4">
            <div className="flex items-center gap-2 border-b border-gray-100 dark:border-white/5 pb-3">
              <BookOpen className="w-5 h-5 text-amber-500" />
              <h3 className="text-base font-bold text-wasl-navy-900 dark:text-white">
                {t.religion.customsTitle}
              </h3>
            </div>

            <div className="space-y-3">
              {religionData.customsAndEtiquette.map((custom, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-gray-50 dark:bg-wasl-navy-800/60">
                  <span className="text-xs font-bold text-amber-700 dark:text-amber-400 block mb-1">
                    {custom.topic}
                  </span>
                  <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                    {custom.advice}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>

      {/* Strict Neutrality & Legal Disclaimer */}
      <div className="p-4 rounded-2xl border border-amber-200 dark:border-amber-900/40 bg-amber-50/70 dark:bg-amber-950/20 text-amber-900 dark:text-amber-200 text-xs flex items-start gap-2.5">
        <HelpCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
        <span>{religionData.legalAndOfficialDisclaimer || t.religion.disclaimer}</span>
      </div>
    </div>
  );
}
