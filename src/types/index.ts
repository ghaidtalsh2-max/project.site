export type JourneyMode =
  | 'idle'
  | 'analyzing'
  | 'clarifying'
  | 'destination_confirmed'
  | 'traveling'
  | 'arrived';

export interface Coordinates {
  lat: number;
  lng: number;
  name: string;
  country: string;
}

export interface ClarifyingQuestion {
  id: string;
  question: string;
  options: string[];
  type?: 'single' | 'multiple' | 'text';
  category?: string;
}

export interface JourneyMilestone {
  phase: string;
  timing: string;
  description: string;
  tips: string[];
}

export interface ChecklistItem {
  id: string;
  item: string;
  priority: 'urgent' | 'recommended' | 'optional';
  category: string;
  completed?: boolean;
}

export interface JourneyPlan {
  destinationName: string;
  countryName: string;
  countryCode: string;
  tagline: string;
  overview: string;
  keyPhases: JourneyMilestone[];
  checklist: ChecklistItem[];
}

export interface TravelIntent {
  origin: {
    name: string;
    country: string;
    city?: string;
    coordinates?: { lat: number; lng: number };
  };
  destination: {
    name: string;
    country: string;
    city?: string;
    countryCode?: string;
    coordinates?: { lat: number; lng: number };
  };
  persona: string; // e.g. "student", "expat professional", "tourist", "remote worker"
  duration: string; // e.g. "1 year", "3 months", "2 weeks"
  interests: string[];
  needsClarification: boolean;
  clarifyingQuestions: ClarifyingQuestion[];
  confidence: number;
  summary: string;
  journeyPlan?: JourneyPlan;
}

export interface CultureSenseData {
  destination: string;
  overview: string;
  keyPillars: {
    title: string;
    description: string;
    icon?: string;
  }[];
  socialEtiquette: {
    category: string;
    dos: string[];
    donts: string[];
    reasoning: string;
  }[];
  communicationNuances: {
    topic: string;
    guide: string;
    context: string;
  }[];
  workAndStudyNorms: {
    area: string;
    advice: string;
  }[];
  disclaimer: string;
}

export interface LanguagePhrase {
  expression: string;
  scriptText?: string;
  transliteration: string;
  meaning: string;
  register: 'polite' | 'casual' | 'formal' | 'honorific';
  whenToUse: string;
  whenNotToUse: string;
  culturalWhy: string;
}

export interface LanguageSituation {
  situation: string;
  title: string;
  description?: string;
  phrases: LanguagePhrase[];
}

export interface LocalLanguageData {
  languageName: string;
  nativeName: string;
  scriptName: string;
  overview: string;
  situations: LanguageSituation[];
  linguisticTips: string[];
}

export interface ReligionContextData {
  destination: string;
  overview: string;
  customsAndEtiquette: {
    topic: string;
    advice: string;
  }[];
  observancesAndHolidays: {
    name: string;
    impactOnDailyLife: string;
    dateOrSeason: string;
  }[];
  placesOfWorshipEtiquette: {
    rule: string;
    details: string;
  }[];
  dietaryPractices: {
    category: string; // e.g. Halal, Kosher, Vegetarian, Fasting seasons
    availabilityAndAdvice: string;
  }[];
  legalAndOfficialDisclaimer: string;
}

export interface SafetyIndicator {
  flag: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  explanation: string;
}

export interface SafetyAnalysisResult {
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  confidenceScore: number; // 0 to 100
  summary: string;
  channelDetected: 'sms' | 'email' | 'whatsapp' | 'chat' | 'unknown';
  scamIndicators: SafetyIndicator[];
  psychologicalTriggers: string[];
  saferNextSteps: string[];
  disclaimer: string;
}

export interface PlaceItem {
  id: string;
  name: string;
  category: 'neighborhood' | 'culture' | 'student_hub' | 'worship' | 'food' | 'essential';
  description: string;
  rating?: number;
  userRatingsTotal?: number;
  address: string;
  photoUrl?: string;
  photoReference?: string;
  googleMapsUrl?: string;
  lat?: number;
  lng?: number;
}

export interface PlacesResponse {
  destination: string;
  places: PlaceItem[];
  error?: string;
  missingApiKey?: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
}

export interface ThemeColors {
  accent: string;
  accentHover: string;
  secondary: string;
  glow: string;
  gradient1: string;
  gradient2: string;
  surface: string;
  border: string;
  textMuted: string;
}

export interface DestinationTheme {
  id: string;
  name: string;
  countryCode: string;
  coordinates: { lat: number; lng: number };
  defaultOriginCoordinates?: { lat: number; lng: number };
  tokens: {
    light: ThemeColors;
    dark: ThemeColors;
  };
  motifs: string[];
  culturalDescription: string;
}
