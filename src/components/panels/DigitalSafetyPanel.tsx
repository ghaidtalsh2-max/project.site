'use client';

import React, { useState } from 'react';
import { useJourney } from '@/context/JourneyContext';
import { useI18n } from '@/context/I18nContext';
import { Card, Badge, Button } from '@/components/ui';
import {
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  Flame,
  CheckCircle2,
  Lock,
  Sparkles,
  HelpCircle,
  ArrowRight,
  ArrowLeft,
  MessageSquareWarning,
  Send,
  AlertOctagon,
} from 'lucide-react';

export function DigitalSafetyPanel() {
  const {
    safetyResult,
    isAnalyzingSafety,
    safetyError,
    analyzeSafetyMessage,
    intent,
  } = useJourney();
  const { t, isRTL } = useI18n();
  const [messageText, setMessageText] = useState('');
  const [channel, setChannel] = useState<'unknown' | 'sms' | 'whatsapp' | 'email' | 'chat'>('unknown');

  const sampleScams = [
    {
      title: t.safety.sampleScam1,
      channel: 'email' as const,
      text: 'Dear international student, to secure your private studio apartment in Shinjuku Tokyo before arrival, please wire the deposit of $1,200 immediately via Western Union or Bitcoin. We have 14 other applicants waiting. If not paid in 2 hours, your reservation will be canceled.',
    },
    {
      title: t.safety.sampleScam2,
      channel: 'whatsapp' as const,
      text: 'Hello! I am an official immigration officer assisting students with fast-track visas. Pay $350 via direct PayPal transfer within 24 hours to prevent your visa application from being rejected at customs.',
    },
    {
      title: t.safety.sampleScam3,
      channel: 'chat' as const,
      text: 'Earn $300/day working from your dorm room in Tokyo! No experience required, just review products and deposit funds into our verified crypto trading bot. Guaranteed daily return!',
    },
  ];

  const handleAnalyze = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!messageText.trim() || isAnalyzingSafety) return;
    analyzeSafetyMessage(messageText, channel);
  };

  const handleSelectSample = (sample: typeof sampleScams[0]) => {
    setMessageText(sample.text);
    setChannel(sample.channel);
    analyzeSafetyMessage(sample.text, sample.channel);
  };

  const renderRiskBadge = (risk: string) => {
    switch (risk?.toUpperCase()) {
      case 'CRITICAL':
        return (
          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-red-600 text-white font-bold shadow-lg">
            <Flame className="w-5 h-5 animate-bounce" />
            <span>{t.safety.riskCritical}</span>
          </div>
        );
      case 'HIGH':
        return (
          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-rose-500 text-white font-bold shadow-md">
            <AlertOctagon className="w-5 h-5" />
            <span>{t.safety.riskHigh}</span>
          </div>
        );
      case 'MEDIUM':
        return (
          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-amber-500 text-white font-bold shadow-md">
            <AlertTriangle className="w-5 h-5" />
            <span>{t.safety.riskMedium}</span>
          </div>
        );
      case 'LOW':
        return (
          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-emerald-600 text-white font-bold shadow-md">
            <ShieldCheck className="w-5 h-5" />
            <span>{t.safety.riskLow}</span>
          </div>
        );
      default:
        return (
          <Badge variant="navy">{risk}</Badge>
        );
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div>
        <div className="flex items-center gap-2 mb-1.5">
          <Badge variant="danger">{t.safety.badge}</Badge>
          <span className="text-xs text-gray-500 font-medium">
            {isRTL ? 'فحص ضد الهندسة الاجتماعية والتصيد' : 'Social Engineering & Scam Defense'}
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-wasl-navy-900 dark:text-white">
          {t.safety.title}
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          {t.safety.subtitle}
        </p>
      </div>

      {/* Input Message Form */}
      <Card className="p-6 border-red-200/50 dark:border-red-950/40 shadow-card">
        <form onSubmit={handleAnalyze} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-2">
              {isRTL ? 'نص الرسالة أو العرض المشبوه:' : 'Paste Suspicious Message or Listing:'}
            </label>
            <textarea
              rows={4}
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              placeholder={t.safety.inputPlaceholder}
              disabled={isAnalyzingSafety}
              className="w-full px-4 py-3 rounded-xl text-xs sm:text-sm bg-gray-50 dark:bg-wasl-navy-800/80 border border-gray-200 dark:border-white/10 text-wasl-navy-950 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-400 resize-none font-mono"
            />
          </div>

          {/* Channel selector & Submit button */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-2 text-xs">
              <span className="text-gray-400 font-semibold">{t.safety.channelLabel}</span>
              <select
                value={channel}
                onChange={(e) => setChannel(e.target.value as any)}
                className="px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-wasl-navy-800 text-wasl-navy-900 dark:text-white border-0 text-xs focus:ring-1 focus:ring-red-400"
              >
                <option value="unknown">Auto-detect</option>
                <option value="sms">SMS / Text</option>
                <option value="whatsapp">WhatsApp / Telegram</option>
                <option value="email">Email</option>
                <option value="chat">Online Chat / Forum</option>
              </select>
            </div>

            <Button
              type="submit"
              size="md"
              variant="danger"
              isLoading={isAnalyzingSafety}
              disabled={!messageText.trim()}
              className="px-6 font-semibold"
            >
              {isAnalyzingSafety ? (
                t.safety.analyzingBtn
              ) : (
                <span className="inline-flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4" />
                  <span>{t.safety.analyzeBtn}</span>
                </span>
              )}
            </Button>
          </div>
        </form>

        {/* Quick Sample Scam Messages */}
        <div className="pt-6 mt-6 border-t border-gray-100 dark:border-white/5">
          <p className="text-xs font-bold text-gray-400 mb-2">
            {isRTL ? 'أو اختبر أحد السيناريوهات الاحتيالية الشائعة:' : 'Or test a common student/expat scam scenario:'}
          </p>
          <div className="flex flex-wrap gap-2">
            {sampleScams.map((scam, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectSample(scam)}
                disabled={isAnalyzingSafety}
                className="text-xs px-3 py-1.5 rounded-xl border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-wasl-navy-800 text-gray-700 dark:text-gray-300 hover:border-red-400 hover:text-red-600 transition-all text-start"
              >
                🚨 {scam.title}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Safety Analysis Output Result */}
      {safetyResult && (
        <div className="space-y-6 animate-fadeIn">
          {/* Risk Level Verdict Banner */}
          <Card className="p-6 bg-gradient-to-r from-white via-white to-red-50/30 dark:from-wasl-navy-900 dark:to-red-950/20 border-red-200 dark:border-red-900/50 shadow-glow">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100 dark:border-white/10">
              <div>
                <span className="text-xs font-semibold text-gray-400 block mb-1">
                  {t.safety.riskScoreLabel}
                </span>
                <div className="flex items-center gap-3">
                  {renderRiskBadge(safetyResult.riskLevel)}
                  {safetyResult.confidenceScore !== undefined && (
                    <span className="text-xs font-mono font-semibold text-gray-500">
                      Confidence: {safetyResult.confidenceScore}%
                    </span>
                  )}
                </div>
              </div>

              {safetyResult.channelDetected && (
                <Badge variant="navy">
                  Channel: {safetyResult.channelDetected.toUpperCase()}
                </Badge>
              )}
            </div>

            <p className="text-sm sm:text-base text-gray-800 dark:text-gray-200 pt-4 leading-relaxed font-medium">
              {safetyResult.summary}
            </p>
          </Card>

          {/* Grid: Scam Indicators & Psychological Triggers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Specific Indicators */}
            {safetyResult.scamIndicators && safetyResult.scamIndicators.length > 0 && (
              <Card className="p-6 space-y-3">
                <h3 className="text-base font-bold text-wasl-navy-900 dark:text-white flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-red-500" />
                  <span>{t.safety.indicatorsTitle}</span>
                </h3>

                <div className="space-y-3">
                  {safetyResult.scamIndicators.map((ind, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-red-50/50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-xs font-bold text-red-700 dark:text-red-400">
                          {ind.flag}
                        </span>
                        <Badge variant="danger" className="text-[10px] uppercase py-0">
                          {ind.severity}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-700 dark:text-gray-300">
                        {ind.explanation}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Psychological Triggers */}
            {safetyResult.psychologicalTriggers && safetyResult.psychologicalTriggers.length > 0 && (
              <Card className="p-6 space-y-3">
                <h3 className="text-base font-bold text-wasl-navy-900 dark:text-white flex items-center gap-2">
                  <MessageSquareWarning className="w-5 h-5 text-amber-500" />
                  <span>{t.safety.triggersTitle}</span>
                </h3>

                <div className="space-y-2.5">
                  {safetyResult.psychologicalTriggers.map((trig, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30 flex items-center gap-2.5"
                    >
                      <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                      <span className="text-xs sm:text-sm font-semibold text-amber-900 dark:text-amber-200">
                        {trig}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>

          {/* Safer Next Steps Checklist */}
          {safetyResult.saferNextSteps && safetyResult.saferNextSteps.length > 0 && (
            <Card className="p-6 bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-100 dark:border-emerald-900/30">
              <h3 className="text-base font-bold text-emerald-900 dark:text-emerald-300 flex items-center gap-2 mb-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <span>{t.safety.saferStepsTitle}</span>
              </h3>

              <div className="space-y-2.5">
                {safetyResult.saferNextSteps.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-white dark:bg-wasl-navy-800/80 border border-emerald-100 dark:border-emerald-800/40 flex items-start gap-2.5"
                  >
                    <span className="text-emerald-500 font-bold text-sm">#{idx + 1}</span>
                    <span className="text-xs sm:text-sm text-gray-800 dark:text-gray-200">
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Disclaimer */}
          <div className="p-4 rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50/70 dark:bg-wasl-navy-900/50 text-gray-500 dark:text-gray-400 text-xs flex items-start gap-2.5">
            <HelpCircle className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
            <span>{safetyResult.disclaimer || t.safety.disclaimer}</span>
          </div>
        </div>
      )}
    </div>
  );
}
