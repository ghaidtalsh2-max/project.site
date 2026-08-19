'use client';

import React, { useEffect } from 'react';
import { useJourney } from '@/context/JourneyContext';
import { useI18n } from '@/context/I18nContext';
import { Card, Badge, Button } from '@/components/ui';
import {
  Compass,
  CheckCircle,
  XCircle,
  HelpCircle,
  MessageSquare,
  GraduationCap,
  Sparkles,
  RefreshCw,
  AlertCircle,
  Shield,
  Clock,
  Heart,
  Users,
} from 'lucide-react';

export function CultureSensePanel() {
  const {
    cultureData,
    isLoadingCulture,
    cultureError,
    fetchCultureSense,
    intent,
  } = useJourney();
  const { t, isRTL } = useI18n();

  useEffect(() => {
    if (!cultureData && !isLoadingCulture) {
      fetchCultureSense();
    }
  }, [cultureData, isLoadingCulture, fetchCultureSense]);

  const renderPillarIcon = (iconName?: string) => {
    switch (iconName?.toLowerCase()) {
      case 'shield':
        return <Shield className="w-5 h-5 text-wasl-pink-500" />;
      case 'clock':
        return <Clock className="w-5 h-5 text-emerald-500" />;
      case 'heart':
        return <Heart className="w-5 h-5 text-rose-500" />;
      case 'users':
        return <Users className="w-5 h-5 text-purple-500" />;
      default:
        return <Sparkles className="w-5 h-5 text-wasl-pink-500" />;
    }
  };

  if (isLoadingCulture) {
    return (
      <div className="space-y-6 animate-pulse py-6">
        <div className="h-8 bg-gray-200 dark:bg-wasl-navy-800 rounded-xl w-1/3" />
        <div className="h-4 bg-gray-200 dark:bg-wasl-navy-800 rounded w-2/3" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="h-36 bg-gray-200 dark:bg-wasl-navy-800 rounded-2xl" />
          <div className="h-36 bg-gray-200 dark:bg-wasl-navy-800 rounded-2xl" />
          <div className="h-36 bg-gray-200 dark:bg-wasl-navy-800 rounded-2xl" />
        </div>
        <div className="h-64 bg-gray-200 dark:bg-wasl-navy-800 rounded-2xl" />
      </div>
    );
  }

  if (cultureError && !cultureData) {
    return (
      <Card className="p-8 text-center border-red-200 dark:border-red-900/50 bg-red-50/50 dark:bg-red-950/20">
        <AlertCircle className="w-10 h-10 text-red-500 mx-auto mb-3" />
        <h3 className="text-lg font-bold text-red-700 dark:text-red-300 mb-2">
          {isRTL ? 'تعذر تحميل بوصلة الثقافة' : 'Unable to Load Culture Sense'}
        </h3>
        <p className="text-xs sm:text-sm text-red-600/90 dark:text-red-400 mb-6 max-w-md mx-auto">
          {cultureError}
        </p>
        <Button size="sm" variant="outline" onClick={() => fetchCultureSense(true)}>
          <RefreshCw className="w-4 h-4 mr-2" />
          {t.cultureSense.refreshBtn}
        </Button>
      </Card>
    );
  }

  if (!cultureData) return null;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <Badge variant="pink">{t.cultureSense.badge}</Badge>
            <span className="text-xs text-gray-500 font-medium">
              {cultureData.destination}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-wasl-navy-900 dark:text-white">
            {t.cultureSense.title}
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {cultureData.overview || t.cultureSense.subtitle}
          </p>
        </div>

        <Button
          size="sm"
          variant="outline"
          onClick={() => fetchCultureSense(true)}
          className="self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
          <span>{t.cultureSense.refreshBtn}</span>
        </Button>
      </div>

      {/* Key Pillars */}
      {cultureData.keyPillars && cultureData.keyPillars.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-base font-bold text-wasl-navy-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-wasl-pink-500" />
            <span>{t.cultureSense.pillarsTitle}</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {cultureData.keyPillars.map((pillar, idx) => (
              <Card
                key={idx}
                className="p-5 border-gray-100 dark:border-white/5 hover:border-wasl-pink-300 dark:hover:border-wasl-pink-700 transition-all"
              >
                <div className="p-2.5 rounded-xl bg-wasl-pink-50 dark:bg-wasl-pink-950/40 w-fit mb-3">
                  {renderPillarIcon(pillar.icon)}
                </div>
                <h4 className="font-bold text-base text-wasl-navy-900 dark:text-white mb-1.5">
                  {pillar.title}
                </h4>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {pillar.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Social Etiquette: Do's and Don'ts */}
      {cultureData.socialEtiquette && cultureData.socialEtiquette.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-base font-bold text-wasl-navy-900 dark:text-white flex items-center gap-2">
            <Compass className="w-4 h-4 text-wasl-pink-500" />
            <span>{t.cultureSense.socialEtiquetteTitle}</span>
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {cultureData.socialEtiquette.map((cat, idx) => (
              <Card key={idx} className="p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-gray-100 dark:border-white/5 pb-3">
                  <h4 className="font-bold text-base text-wasl-navy-900 dark:text-white">
                    {cat.category}
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* DO's */}
                  <div className="p-3.5 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30">
                    <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5 mb-2.5">
                      <CheckCircle className="w-3.5 h-3.5" />
                      {t.cultureSense.dosTitle}
                    </span>
                    <ul className="space-y-2 text-xs text-gray-700 dark:text-gray-300">
                      {cat.dos?.map((item, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-1.5">
                          <span className="text-emerald-500 font-bold">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* DONT's */}
                  <div className="p-3.5 rounded-xl bg-rose-50/60 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30">
                    <span className="text-xs font-bold text-rose-700 dark:text-rose-400 flex items-center gap-1.5 mb-2.5">
                      <XCircle className="w-3.5 h-3.5" />
                      {t.cultureSense.dontsTitle}
                    </span>
                    <ul className="space-y-2 text-xs text-gray-700 dark:text-gray-300">
                      {cat.donts?.map((item, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-1.5">
                          <span className="text-rose-500 font-bold">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {cat.reasoning && (
                  <div className="p-3 rounded-xl bg-gray-50 dark:bg-wasl-navy-800/60 text-xs text-gray-600 dark:text-gray-400">
                    <span className="font-semibold text-wasl-pink-600 dark:text-wasl-pink-400 block mb-0.5">
                      {t.cultureSense.whyLabel}
                    </span>
                    {cat.reasoning}
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Communication Nuances & Hierarchy */}
      {cultureData.communicationNuances && cultureData.communicationNuances.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-base font-bold text-wasl-navy-900 dark:text-white flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-purple-500" />
            <span>{t.cultureSense.communicationTitle}</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {cultureData.communicationNuances.map((item, idx) => (
              <Card key={idx} className="p-5">
                <h4 className="font-bold text-sm sm:text-base text-wasl-navy-900 dark:text-white mb-2">
                  {item.topic}
                </h4>
                <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 mb-2 leading-relaxed">
                  {item.guide}
                </p>
                {item.context && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 italic">
                    💡 {item.context}
                  </p>
                )}
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Work and Academic Norms */}
      {cultureData.workAndStudyNorms && cultureData.workAndStudyNorms.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-base font-bold text-wasl-navy-900 dark:text-white flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-emerald-500" />
            <span>{t.cultureSense.workStudyTitle}</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {cultureData.workAndStudyNorms.map((item, idx) => (
              <Card key={idx} className="p-4">
                <h4 className="font-bold text-sm text-wasl-navy-900 dark:text-white mb-1.5">
                  {item.area}
                </h4>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  {item.advice}
                </p>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Mandatory Sociological Disclaimer */}
      <div className="p-4 rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50/70 dark:bg-wasl-navy-900/50 text-gray-500 dark:text-gray-400 text-xs flex items-start gap-2.5">
        <HelpCircle className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
        <span>{cultureData.disclaimer || t.cultureSense.disclaimer}</span>
      </div>
    </div>
  );
}
