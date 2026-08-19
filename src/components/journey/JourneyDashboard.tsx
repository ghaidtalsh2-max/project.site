'use client';

import React from 'react';
import { useJourney } from '@/context/JourneyContext';
import { useI18n } from '@/context/I18nContext';
import {
  Compass,
  MapPin,
  Languages,
  Landmark,
  ShieldAlert,
  Sparkles,
  Globe2,
} from 'lucide-react';
import { JourneyPlanOverview } from './JourneyPlanOverview';
import { JourneyStages } from './JourneyStages';
import { CultureSensePanel } from '../panels/CultureSensePanel';
import { LocalLanguagePanel } from '../panels/LocalLanguagePanel';
import { ReligionContextPanel } from '../panels/ReligionContextPanel';
import { PlacesGrid } from '../panels/PlacesGrid';
import { DigitalSafetyPanel } from '../panels/DigitalSafetyPanel';
import { TranslatorPanel } from '../panels/TranslatorPanel';

export function JourneyDashboard() {
  const { activeTab, setActiveTab } = useJourney();
  const { t } = useI18n();

  const tabs = [
    { id: 'overview', label: t.tabs.overview, icon: Compass },
    { id: 'culture', label: t.tabs.culture, icon: Sparkles },
    { id: 'language', label: t.tabs.language, icon: Languages },
    { id: 'translate', label: t.tabs.translate, icon: Globe2 },
    { id: 'religion', label: t.tabs.religion, icon: Landmark },
    { id: 'places', label: t.tabs.places, icon: MapPin },
    { id: 'safety', label: t.tabs.safety, icon: ShieldAlert },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 relative z-10 animate-fadeIn">
      {/* Journey Stages (Connected Orbits) */}
      <JourneyStages />

      {/* Navigation Tab Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none border-b border-cosmic-navy/8 dark:border-white/8">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 ${
                isActive
                  ? 'bg-cosmic-navy dark:bg-white text-white dark:text-cosmic-navy shadow-lg shadow-cosmic-navy/10 dark:shadow-white/10 scale-102'
                  : 'bg-white/70 dark:bg-cosmic-navy/50 text-cosmic-navy/70 dark:text-white/70 hover:bg-white dark:hover:bg-cosmic-navy/80 border border-cosmic-navy/5 dark:border-white/5'
              }`}
            >
              <Icon
                className={`w-4 h-4 ${
                  isActive
                    ? 'text-cosmic-rose'
                    : 'text-cosmic-navy/40 dark:text-white/40'
                }`}
              />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Render Active Tab Panel */}
      <div className="min-h-[500px]">
        {activeTab === 'overview' && <JourneyPlanOverview />}
        {activeTab === 'culture' && <CultureSensePanel />}
        {activeTab === 'language' && <LocalLanguagePanel />}
        {activeTab === 'translate' && <TranslatorPanel />}
        {activeTab === 'religion' && <ReligionContextPanel />}
        {activeTab === 'places' && <PlacesGrid />}
        {activeTab === 'safety' && <DigitalSafetyPanel />}
      </div>
    </div>
  );
}
