'use client';

import React, { useState } from 'react';
import { useI18n } from '@/context/I18nContext';
import { useJourney } from '@/context/JourneyContext';
import { ChevronDown, ExternalLink, CheckCircle2, Circle, BookOpen, Compass, FileText, Plane, Sun, Home, Coffee } from 'lucide-react';

interface OfficialResource {
  name: string;
  url: string;
  description: string;
}

interface Stage {
  id: string;
  icon: React.ElementType;
  labelKey: keyof typeof STAGE_LABELS;
  color: string;
  bgColor: string;
  resources?: OfficialResource[];
}

const STAGE_LABELS = {
  beforeYouGo: true,
  documents: true,
  departure: true,
  firstDays: true,
  settlingIn: true,
  dailyLife: true,
} as const;

const STAGES: Stage[] = [
  {
    id: 'beforeYouGo',
    icon: BookOpen,
    labelKey: 'beforeYouGo',
    color: '#E65F91',
    bgColor: 'rgba(230,95,145,0.1)',
    resources: [
      { name: 'Absher', url: 'https://www.absher.sa', description: 'Saudi digital identity platform' },
      { name: 'Nafath', url: 'https://nafath.sa', description: 'National authentication portal' },
      { name: 'Passports (Jawazat)', url: 'https://www.passports.gov.sa', description: 'Saudi passport & visa services' },
      { name: 'Ministry of Foreign Affairs', url: 'https://www.mofa.gov.sa', description: 'Travel documents & consular services' },
    ],
  },
  {
    id: 'documents',
    icon: FileText,
    labelKey: 'documents',
    color: '#8067C7',
    bgColor: 'rgba(128,103,199,0.1)',
    resources: [
      { name: 'Visa Application Portal', url: 'https://visa.mofa.gov.sa', description: 'Official visa services' },
      { name: 'Embassy Directory', url: 'https://www.mofa.gov.sa/en/SaudiMissions/Pages/SaudiMissions.aspx', description: 'Saudi embassies worldwide' },
    ],
  },
  {
    id: 'departure',
    icon: Plane,
    labelKey: 'departure',
    color: '#F4A261',
    bgColor: 'rgba(244,162,97,0.1)',
  },
  {
    id: 'firstDays',
    icon: Sun,
    labelKey: 'firstDays',
    color: '#A8D8C0',
    bgColor: 'rgba(168,216,192,0.1)',
  },
  {
    id: 'settlingIn',
    icon: Home,
    labelKey: 'settlingIn',
    color: '#E65F91',
    bgColor: 'rgba(230,95,145,0.08)',
  },
  {
    id: 'dailyLife',
    icon: Coffee,
    labelKey: 'dailyLife',
    color: '#8067C7',
    bgColor: 'rgba(128,103,199,0.08)',
  },
];

export function JourneyStages() {
  const { t, isRTL } = useI18n();
  const { intent, checklistState, toggleChecklistItem } = useJourney();
  const [openStage, setOpenStage] = useState<string | null>('beforeYouGo');

  const checklist = intent?.journeyPlan?.checklist || [];
  const phases = intent?.journeyPlan?.keyPhases || [];

  return (
    <div className="space-y-6 animate-fadeInUp">
      {/* Journey Header */}
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-cosmic-navy dark:text-white tracking-tight">
            {t.stages.title}
          </h2>
          {intent?.destination?.name && (
            <p className="text-sm text-cosmic-navy/50 dark:text-white/40 mt-1 flex items-center gap-2">
              <span>{intent.origin?.city || intent.origin?.country || '—'}</span>
              <span className="text-cosmic-rose">→</span>
              <span className="font-semibold text-cosmic-navy/70 dark:text-white/60">
                {intent.destination?.city || intent.destination?.country || intent.destination?.name}
              </span>
            </p>
          )}
        </div>

        {/* Progress indicator */}
        {checklist.length > 0 && (
          <div className="text-end">
            <div className="text-2xl font-bold text-cosmic-navy dark:text-white">
              {Math.round((checklist.filter(i => checklistState[i.id]).length / checklist.length) * 100)}%
            </div>
            <div className="text-xs text-cosmic-navy/40 dark:text-white/35">complete</div>
          </div>
        )}
      </div>

      {/* Stage Timeline */}
      <div className="relative">
        {/* Connecting line */}
        <div
          className={`absolute top-6 bottom-6 w-0.5 bg-gradient-to-b from-cosmic-rose/30 via-nebula-violet/30 to-cosmic-rose/10 ${isRTL ? 'right-6' : 'left-6'}`}
          aria-hidden
        />

        <div className="space-y-3">
          {STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isOpen = openStage === stage.id;
            const label = t.stages[stage.labelKey as keyof typeof t.stages];
            // Match phase content by index
            const phaseData = phases[idx];

            return (
              <div key={stage.id} className="relative">
                <button
                  onClick={() => setOpenStage(isOpen ? null : stage.id)}
                  className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300 text-start group ${
                    isOpen
                      ? 'border-cosmic-rose/25 dark:border-cosmic-rose/20 shadow-glow'
                      : 'border-cosmic-navy/8 dark:border-white/8 hover:border-cosmic-navy/15 dark:hover:border-white/15'
                  }`}
                  style={{
                    background: isOpen
                      ? `linear-gradient(135deg, ${stage.bgColor} 0%, rgba(255,255,255,0.8) 100%)`
                      : undefined,
                  }}
                  id={`stage-btn-${stage.id}`}
                >
                  {/* Node */}
                  <div
                    className="relative z-10 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300"
                    style={{
                      background: isOpen ? stage.color : undefined,
                      backgroundColor: !isOpen ? 'rgba(16,24,47,0.05)' : undefined,
                    }}
                  >
                    <Icon
                      className="w-5 h-5"
                      style={{ color: isOpen ? '#FFFFFF' : stage.color }}
                    />
                  </div>

                  {/* Label */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-widest text-cosmic-navy/35 dark:text-white/30">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className={`text-base font-bold transition-colors ${
                        isOpen
                          ? 'text-cosmic-navy dark:text-white'
                          : 'text-cosmic-navy/70 dark:text-white/65 group-hover:text-cosmic-navy dark:group-hover:text-white'
                      }`}>
                        {typeof label === 'string' ? label : String(label)}
                      </h3>
                    </div>
                    {phaseData?.timing && (
                      <p className="text-xs text-cosmic-navy/40 dark:text-white/30 mt-0.5">
                        {phaseData.timing}
                      </p>
                    )}
                  </div>

                  <ChevronDown
                    className={`w-4 h-4 flex-shrink-0 text-cosmic-navy/30 dark:text-white/25 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {/* Expanded Content */}
                {isOpen && (
                  <div className="mt-2 ms-16 animate-slideDown space-y-4">
                    {/* Phase description */}
                    {phaseData && (
                      <div className="rounded-xl border border-cosmic-navy/8 dark:border-white/8 bg-white/80 dark:bg-cosmic-navy/30 p-4">
                        <p className="text-sm text-cosmic-navy/70 dark:text-white/65 leading-relaxed mb-3">
                          {phaseData.description}
                        </p>
                        {phaseData.tips && phaseData.tips.length > 0 && (
                          <ul className="space-y-1.5">
                            {phaseData.tips.map((tip, i) => (
                              <li key={i} className="flex items-start gap-2 text-xs text-cosmic-navy/60 dark:text-white/50">
                                <span className="text-cosmic-rose mt-0.5 flex-shrink-0">•</span>
                                <span>{tip}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}

                    {/* Checklist items for this stage */}
                    {checklist.filter(item => item.category?.toLowerCase().includes(stage.id.toLowerCase()) || idx === 0).slice(0, 4).map(item => {
                      const isChecked = !!checklistState[item.id];
                      return (
                        <div
                          key={item.id}
                          onClick={() => toggleChecklistItem(item.id)}
                          className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                            isChecked
                              ? 'border-emerald-200 dark:border-emerald-800/40 bg-emerald-50/60 dark:bg-emerald-950/20'
                              : 'border-cosmic-navy/8 dark:border-white/8 bg-white/60 dark:bg-cosmic-navy/20 hover:border-cosmic-navy/15 dark:hover:border-white/15'
                          }`}
                        >
                          {isChecked
                            ? <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 flex-shrink-0" />
                            : <Circle className="w-4.5 h-4.5 text-cosmic-navy/25 dark:text-white/20 flex-shrink-0" />
                          }
                          <span className={`text-sm ${isChecked ? 'line-through text-cosmic-navy/35 dark:text-white/30' : 'text-cosmic-navy/70 dark:text-white/65'}`}>
                            {item.item}
                          </span>
                          <span className={`ms-auto text-[10px] font-semibold uppercase tracking-wide flex-shrink-0 ${
                            item.priority === 'urgent' ? 'text-red-500' : item.priority === 'recommended' ? 'text-amber-500' : 'text-cosmic-navy/30 dark:text-white/25'
                          }`}>
                            {item.priority}
                          </span>
                        </div>
                      );
                    })}

                    {/* Official Resources */}
                    {stage.resources && stage.resources.length > 0 && (
                      <div className="rounded-xl border border-cosmic-navy/8 dark:border-white/8 bg-white/60 dark:bg-cosmic-navy/20 overflow-hidden">
                        <div className="flex items-center gap-2 px-4 py-3 border-b border-cosmic-navy/6 dark:border-white/6">
                          <Compass className="w-3.5 h-3.5 text-cosmic-rose" />
                          <span className="text-xs font-bold uppercase tracking-wider text-cosmic-navy/55 dark:text-white/45">
                            {t.stages.officialResources}
                          </span>
                        </div>
                        <div className="divide-y divide-cosmic-navy/5 dark:divide-white/5">
                          {stage.resources.map((res) => (
                            <a
                              key={res.url}
                              href={res.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between px-4 py-3 hover:bg-cosmic-rose/4 transition-colors group"
                            >
                              <div>
                                <p className="text-sm font-semibold text-cosmic-navy dark:text-white group-hover:text-cosmic-rose transition-colors">
                                  {res.name}
                                </p>
                                <p className="text-xs text-cosmic-navy/40 dark:text-white/35 mt-0.5">
                                  {res.description}
                                </p>
                              </div>
                              <ExternalLink className="w-3.5 h-3.5 text-cosmic-navy/30 dark:text-white/25 group-hover:text-cosmic-rose flex-shrink-0 ms-3" />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
