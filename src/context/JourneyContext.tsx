'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import {
  JourneyMode,
  TravelIntent,
  CultureSenseData,
  LocalLanguageData,
  ReligionContextData,
  PlacesResponse,
  SafetyAnalysisResult,
  ChatMessage,
  ChecklistItem,
} from '@/types';
import { useI18n } from './I18nContext';
import { useTheme } from './ThemeContext';

export interface JourneyContextType {
  mode: JourneyMode;
  setMode: (mode: JourneyMode) => void;
  userInput: string;
  setUserInput: (input: string) => void;
  intent: TravelIntent | null;
  activeTab: string;
  setActiveTab: (tab: string) => void;

  // Panel data states
  cultureData: CultureSenseData | null;
  languageData: LocalLanguageData | null;
  religionData: ReligionContextData | null;
  placesData: PlacesResponse | null;
  safetyResult: SafetyAnalysisResult | null;
  chatMessages: ChatMessage[];
  checklistState: Record<string, boolean>;

  // Loading states
  isAnalyzing: boolean;
  isLoadingCulture: boolean;
  isLoadingLanguage: boolean;
  isLoadingReligion: boolean;
  isLoadingPlaces: boolean;
  isAnalyzingSafety: boolean;
  isSendingChat: boolean;

  // Error states
  generalError: string | null;
  cultureError: string | null;
  languageError: string | null;
  religionError: string | null;
  placesError: string | null;
  safetyError: string | null;
  chatError: string | null;

  // Actions
  submitTravelPrompt: (promptText: string) => Promise<void>;
  confirmDestination: (clarificationAnswers?: Record<string, string>) => Promise<void>;
  fetchCultureSense: (force?: boolean) => Promise<void>;
  fetchLocalLanguage: (situation?: string, force?: boolean) => Promise<void>;
  fetchReligionContext: (force?: boolean) => Promise<void>;
  fetchPlaces: (category?: string, force?: boolean) => Promise<void>;
  analyzeSafetyMessage: (msg: string, channel?: string) => Promise<void>;
  sendChatMessage: (msg: string) => Promise<void>;
  toggleChecklistItem: (id: string) => void;
  resetJourney: () => void;
}

const JourneyContext = createContext<JourneyContextType | undefined>(undefined);

export function JourneyProvider({ children }: { children: React.ReactNode }) {
  const { language } = useI18n();
  const { setDestination, reducedMotion } = useTheme();

  const [mode, setMode] = useState<JourneyMode>('idle');
  const [userInput, setUserInput] = useState('');
  const [intent, setIntent] = useState<TravelIntent | null>(null);
  const [activeTab, setActiveTab] = useState('overview');

  const [cultureData, setCultureData] = useState<CultureSenseData | null>(null);
  const [languageData, setLanguageData] = useState<LocalLanguageData | null>(null);
  const [religionData, setReligionData] = useState<ReligionContextData | null>(null);
  const [placesData, setPlacesData] = useState<PlacesResponse | null>(null);
  const [safetyResult, setSafetyResult] = useState<SafetyAnalysisResult | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [checklistState, setChecklistState] = useState<Record<string, boolean>>({});

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isLoadingCulture, setIsLoadingCulture] = useState(false);
  const [isLoadingLanguage, setIsLoadingLanguage] = useState(false);
  const [isLoadingReligion, setIsLoadingReligion] = useState(false);
  const [isLoadingPlaces, setIsLoadingPlaces] = useState(false);
  const [isAnalyzingSafety, setIsAnalyzingSafety] = useState(false);
  const [isSendingChat, setIsSendingChat] = useState(false);

  const [generalError, setGeneralError] = useState<string | null>(null);
  const [cultureError, setCultureError] = useState<string | null>(null);
  const [languageError, setLanguageError] = useState<string | null>(null);
  const [religionError, setReligionError] = useState<string | null>(null);
  const [placesError, setPlacesError] = useState<string | null>(null);
  const [safetyError, setSafetyError] = useState<string | null>(null);
  const [chatError, setChatError] = useState<string | null>(null);

  // Sync theme when destination is resolved
  useEffect(() => {
    if (intent?.destination?.name || intent?.destination?.country) {
      setDestination(intent.destination.city || intent.destination.country || intent.destination.name);
    }
  }, [intent, setDestination]);

  const submitTravelPrompt = useCallback(
    async (promptText: string) => {
      if (!promptText || promptText.trim().length === 0) return;

      setIsAnalyzing(true);
      setGeneralError(null);
      setUserInput(promptText);

      try {
        const res = await fetch('/api/journey', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userInput: promptText, language }),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || `Error ${res.status}: Failed to analyze travel intent.`);
        }

        setIntent(data);

        // Transition destination theme
        if (data.destination?.name || data.destination?.country) {
          setDestination(data.destination.city || data.destination.country || data.destination.name);
        }

        if (data.needsClarification && data.clarifyingQuestions && data.clarifyingQuestions.length > 0) {
          setMode('clarifying');
        } else {
          setMode('destination_confirmed');
        }
      } catch (err: any) {
        setGeneralError(err.message || 'Failed to process journey intent.');
        setMode('idle');
      } finally {
        setIsAnalyzing(false);
      }
    },
    [language, setDestination]
  );

  const fetchCultureSense = useCallback(
    async (force = false) => {
      if (!intent?.destination?.name) return;
      if (cultureData && !force) return;

      setIsLoadingCulture(true);
      setCultureError(null);

      try {
        const res = await fetch('/api/culture-sense', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            destination: intent.destination.city || intent.destination.country || intent.destination.name,
            persona: intent.persona,
            language,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Failed to load Culture Sense');
        }
        setCultureData(data);
      } catch (err: any) {
        setCultureError(err.message || 'Failed to load Culture Sense');
      } finally {
        setIsLoadingCulture(false);
      }
    },
    [intent, cultureData, language]
  );

  const fetchLocalLanguage = useCallback(
    async (situation?: string, force = false) => {
      if (!intent?.destination?.name) return;
      if (languageData && !force && !situation) return;

      setIsLoadingLanguage(true);
      setLanguageError(null);

      try {
        const res = await fetch('/api/local-language', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            destination: intent.destination.city || intent.destination.country || intent.destination.name,
            situation,
            persona: intent.persona,
            language,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Failed to load Local Language');
        }
        setLanguageData(data);
      } catch (err: any) {
        setLanguageError(err.message || 'Failed to load Local Language');
      } finally {
        setIsLoadingLanguage(false);
      }
    },
    [intent, languageData, language]
  );

  const fetchReligionContext = useCallback(
    async (force = false) => {
      if (!intent?.destination?.name) return;
      if (religionData && !force) return;

      setIsLoadingReligion(true);
      setReligionError(null);

      try {
        const res = await fetch('/api/religion', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            destination: intent.destination.city || intent.destination.country || intent.destination.name,
            language,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Failed to load Religion Context');
        }
        setReligionData(data);
      } catch (err: any) {
        setReligionError(err.message || 'Failed to load Religion Context');
      } finally {
        setIsLoadingReligion(false);
      }
    },
    [intent, religionData, language]
  );

  const fetchPlaces = useCallback(
    async (category = 'all', force = false) => {
      if (!intent?.destination?.name) return;
      if (placesData && !force && category === 'all') return;

      setIsLoadingPlaces(true);
      setPlacesError(null);

      try {
        const res = await fetch('/api/places', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            destination: intent.destination.city || intent.destination.country || intent.destination.name,
            category,
            persona: intent.persona,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Failed to load places');
        }
        setPlacesData(data);
      } catch (err: any) {
        setPlacesError(err.message || 'Failed to load places');
      } finally {
        setIsLoadingPlaces(false);
      }
    },
    [intent, placesData]
  );

  const confirmDestination = useCallback(
    async (clarificationAnswers?: Record<string, string>) => {
      if (!intent) return;

      setMode('traveling');

      // If clarifications were provided, refine intent in background
      if (clarificationAnswers && Object.keys(clarificationAnswers).length > 0) {
        fetch('/api/journey', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userInput: userInput,
            existingContext: { previousIntent: intent, answers: clarificationAnswers },
            language,
          }),
        })
          .then((res) => res.json())
          .then((updated) => {
            if (updated && !updated.error) {
              setIntent(updated);
            }
          })
          .catch(() => {});
      }

      // Trigger pre-fetching of all core panels in parallel
      fetchCultureSense();
      fetchLocalLanguage();
      fetchReligionContext();
      fetchPlaces();

      // Set greeting message in chat
      const destName = intent.destination?.city || intent.destination?.country || intent.destination?.name;
      setChatMessages([
        {
          id: 'welcome-1',
          role: 'assistant',
          content:
            language === 'ar'
              ? `أهلاً بك! أنا رفيقك «وَصْل». تم إعداد خطتك للانتقال إلى **${destName}**. يمكنك سؤالي عن أي تفاصيل تتعلق بالسكن، الإجراءات، العادات، أو الحياة اليومية هناك.`
              : `Welcome to WASL! Your personalized transition plan to **${destName}** is ready. Feel free to ask me anything about paperwork, neighborhood safety, daily etiquette, or student/expat logistics!`,
          timestamp: Date.now(),
        },
      ]);

      // Flight animation duration: 2.2s (or 500ms if reduced motion)
      const travelDuration = reducedMotion ? 500 : 2200;
      setTimeout(() => {
        setMode('arrived');
      }, travelDuration);
    },
    [
      intent,
      userInput,
      language,
      reducedMotion,
      fetchCultureSense,
      fetchLocalLanguage,
      fetchReligionContext,
      fetchPlaces,
    ]
  );

  const analyzeSafetyMessage = useCallback(
    async (msg: string, channel = 'unknown') => {
      if (!msg || msg.trim().length === 0) return;

      setIsAnalyzingSafety(true);
      setSafetyError(null);

      try {
        const res = await fetch('/api/safety-check', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: msg,
            channel,
            destination: intent?.destination?.name,
            language,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Failed to complete safety screening');
        }
        setSafetyResult(data);
      } catch (err: any) {
        setSafetyError(err.message || 'Failed to complete safety screening');
      } finally {
        setIsAnalyzingSafety(false);
      }
    },
    [intent, language]
  );

  const sendChatMessage = useCallback(
    async (content: string) => {
      if (!content || content.trim().length === 0) return;

      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        content,
        timestamp: Date.now(),
      };

      const newMessages = [...chatMessages, userMsg];
      setChatMessages(newMessages);
      setIsSendingChat(true);
      setChatError(null);

      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
            context: {
              origin: intent?.origin?.name,
              destination: intent?.destination?.name,
              persona: intent?.persona,
            },
            language,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Chat request failed');
        }

        setChatMessages((prev) => [
          ...prev,
          {
            id: `assistant-${Date.now()}`,
            role: 'assistant',
            content: data.content,
            timestamp: Date.now(),
          },
        ]);
      } catch (err: any) {
        setChatError(err.message || 'Failed to get response from assistant');
      } finally {
        setIsSendingChat(false);
      }
    },
    [chatMessages, intent, language]
  );

  const toggleChecklistItem = useCallback((id: string) => {
    setChecklistState((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }, []);

  const resetJourney = useCallback(() => {
    setMode('idle');
    setIntent(null);
    setUserInput('');
    setCultureData(null);
    setLanguageData(null);
    setReligionData(null);
    setPlacesData(null);
    setSafetyResult(null);
    setChatMessages([]);
    setGeneralError(null);
    setActiveTab('overview');
  }, []);

  return (
    <JourneyContext.Provider
      value={{
        mode,
        setMode,
        userInput,
        setUserInput,
        intent,
        activeTab,
        setActiveTab,
        cultureData,
        languageData,
        religionData,
        placesData,
        safetyResult,
        chatMessages,
        checklistState,
        isAnalyzing,
        isLoadingCulture,
        isLoadingLanguage,
        isLoadingReligion,
        isLoadingPlaces,
        isAnalyzingSafety,
        isSendingChat,
        generalError,
        cultureError,
        languageError,
        religionError,
        placesError,
        safetyError,
        chatError,
        submitTravelPrompt,
        confirmDestination,
        fetchCultureSense,
        fetchLocalLanguage,
        fetchReligionContext,
        fetchPlaces,
        analyzeSafetyMessage,
        sendChatMessage,
        toggleChecklistItem,
        resetJourney,
      }}
    >
      {children}
    </JourneyContext.Provider>
  );
}

export function useJourney() {
  const context = useContext(JourneyContext);
  if (!context) {
    throw new Error('useJourney must be used within a JourneyProvider');
  }
  return context;
}
