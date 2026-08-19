import { DestinationTheme, ThemeColors } from '@/types';

export const DEFAULT_THEME_COLORS_LIGHT: ThemeColors = {
  accent: '#E85D75', // WASL rose pink
  accentHover: '#D33B58',
  secondary: '#0B132B',
  glow: 'rgba(232, 93, 117, 0.25)',
  gradient1: 'rgba(232, 93, 117, 0.12)',
  gradient2: 'rgba(221, 214, 254, 0.25)',
  surface: '#FFFFFF',
  border: 'rgba(11, 19, 43, 0.1)',
  textMuted: '#627D98',
};

export const DEFAULT_THEME_COLORS_DARK: ThemeColors = {
  accent: '#F3A4B5',
  accentHover: '#ED7894',
  secondary: '#DDD6FE',
  glow: 'rgba(243, 164, 181, 0.3)',
  gradient1: 'rgba(232, 93, 117, 0.18)',
  gradient2: 'rgba(139, 92, 246, 0.15)',
  surface: '#101B37',
  border: 'rgba(255, 255, 255, 0.12)',
  textMuted: '#9FB3C8',
};

export const DESTINATION_THEMES: Record<string, DestinationTheme> = {
  japan: {
    id: 'japan',
    name: 'Japan',
    countryCode: 'JP',
    coordinates: { lat: 35.6762, lng: 139.6503 }, // Tokyo
    defaultOriginCoordinates: { lat: 24.7136, lng: 46.6753 }, // Riyadh
    tokens: {
      light: {
        accent: '#E06D83', // Sakura rose
        accentHover: '#C94F68',
        secondary: '#1A2A44', // Indigo navy
        glow: 'rgba(224, 109, 131, 0.3)',
        gradient1: 'rgba(224, 109, 131, 0.15)',
        gradient2: 'rgba(248, 204, 213, 0.3)',
        surface: '#FFFFFF',
        border: 'rgba(26, 42, 68, 0.12)',
        textMuted: '#5C6F84',
      },
      dark: {
        accent: '#F8A5B6', // Glowing sakura
        accentHover: '#E06D83',
        secondary: '#E2E8F0',
        glow: 'rgba(248, 165, 182, 0.35)',
        gradient1: 'rgba(224, 109, 131, 0.22)',
        gradient2: 'rgba(26, 42, 68, 0.6)',
        surface: '#0F1A2E',
        border: 'rgba(248, 165, 182, 0.2)',
        textMuted: '#A0B2C6',
      },
    },
    motifs: ['Cherry Blossom Petals', 'Geometric Kumiko Grids', 'Minimalist Arcs', 'Zen Wave Ripples'],
    culturalDescription: 'Inspired by springtime sakura, tranquil indigo textiles, and minimalist architectural harmony.',
  },

  turkey: {
    id: 'turkey',
    name: 'Turkey',
    countryCode: 'TR',
    coordinates: { lat: 41.0082, lng: 28.9784 }, // Istanbul
    defaultOriginCoordinates: { lat: 24.7136, lng: 46.6753 },
    tokens: {
      light: {
        accent: '#D96B43', // Terracotta warmth
        accentHover: '#BA5028',
        secondary: '#0F3057', // Bosphorus deep blue
        glow: 'rgba(217, 107, 67, 0.3)',
        gradient1: 'rgba(217, 107, 67, 0.14)',
        gradient2: 'rgba(64, 165, 150, 0.18)', // Turquoise mist
        surface: '#FFFFFF',
        border: 'rgba(15, 48, 87, 0.12)',
        textMuted: '#596E79',
      },
      dark: {
        accent: '#E88562',
        accentHover: '#D96B43',
        secondary: '#A3D2CA',
        glow: 'rgba(232, 133, 98, 0.35)',
        gradient1: 'rgba(217, 107, 67, 0.25)',
        gradient2: 'rgba(15, 48, 87, 0.65)',
        surface: '#0B1E36',
        border: 'rgba(232, 133, 98, 0.2)',
        textMuted: '#9FB3C8',
      },
    },
    motifs: ['Iznik Ceramic Arcs', 'Bosphorus Currents', 'Terracotta Vaults', 'Warm Anatolian Sun'],
    culturalDescription: 'Inspired by terracotta clay, Bosphorus waterways, and warm Mediterranean sunsets.',
  },

  saudi_arabia: {
    id: 'saudi_arabia',
    name: 'Saudi Arabia',
    countryCode: 'SA',
    coordinates: { lat: 24.7136, lng: 46.6753 }, // Riyadh
    defaultOriginCoordinates: { lat: 35.6762, lng: 139.6503 },
    tokens: {
      light: {
        accent: '#D85A7F', // Taif Rose
        accentHover: '#B83D62',
        secondary: '#0B1F38', // Arabian Night Navy
        glow: 'rgba(216, 90, 127, 0.3)',
        gradient1: 'rgba(216, 90, 127, 0.12)',
        gradient2: 'rgba(197, 160, 89, 0.2)', // Desert golden sand
        surface: '#FFFFFF',
        border: 'rgba(11, 31, 56, 0.12)',
        textMuted: '#6B7C8E',
      },
      dark: {
        accent: '#F28DAA',
        accentHover: '#D85A7F',
        secondary: '#F1D6A7', // Soft warm sand
        glow: 'rgba(242, 141, 170, 0.35)',
        gradient1: 'rgba(216, 90, 127, 0.22)',
        gradient2: 'rgba(11, 31, 56, 0.7)',
        surface: '#0A1728',
        border: 'rgba(242, 141, 170, 0.2)',
        textMuted: '#A5B5C5',
      },
    },
    motifs: ['Taif Rose Petals', 'Najdi Geometric Triangular Accents', 'Gentle Dune Ridges', 'Oasis Palm Foliage'],
    culturalDescription: 'Inspired by fragrant Taif mountain roses, starlit Arabian desert horizons, and modern oasis architecture.',
  },

  united_kingdom: {
    id: 'united_kingdom',
    name: 'United Kingdom',
    countryCode: 'GB',
    coordinates: { lat: 51.5074, lng: -0.1278 }, // London
    defaultOriginCoordinates: { lat: 24.7136, lng: 46.6753 },
    tokens: {
      light: {
        accent: '#C73E5A', // London rose/crimson
        accentHover: '#A82B44',
        secondary: '#1C2E4A', // Thames slate navy
        glow: 'rgba(199, 62, 90, 0.25)',
        gradient1: 'rgba(199, 62, 90, 0.12)',
        gradient2: 'rgba(148, 163, 184, 0.25)',
        surface: '#FFFFFF',
        border: 'rgba(28, 46, 74, 0.12)',
        textMuted: '#586A7A',
      },
      dark: {
        accent: '#E66A84',
        accentHover: '#C73E5A',
        secondary: '#CBD5E1',
        glow: 'rgba(230, 106, 132, 0.35)',
        gradient1: 'rgba(199, 62, 90, 0.2)',
        gradient2: 'rgba(28, 46, 74, 0.7)',
        surface: '#111A29',
        border: 'rgba(230, 106, 132, 0.2)',
        textMuted: '#94A3B8',
      },
    },
    motifs: ['Brick Archways', 'Regent River Lines', 'Clocktower Proportions', 'Verdant Garden Squares'],
    culturalDescription: 'Inspired by heritage brickwork, river fog atmospheres, and royal botanical gardens.',
  },

  south_korea: {
    id: 'south_korea',
    name: 'South Korea',
    countryCode: 'KR',
    coordinates: { lat: 37.5665, lng: 126.978 }, // Seoul
    defaultOriginCoordinates: { lat: 24.7136, lng: 46.6753 },
    tokens: {
      light: {
        accent: '#3E8E7E', // Pine celadon / Hanok sage
        accentHover: '#2C6B5E',
        secondary: '#1A2238', // Midnight blue
        glow: 'rgba(62, 142, 126, 0.3)',
        gradient1: 'rgba(62, 142, 126, 0.15)',
        gradient2: 'rgba(232, 130, 145, 0.18)', // Soft blush
        surface: '#FFFFFF',
        border: 'rgba(26, 34, 56, 0.12)',
        textMuted: '#5C6D7E',
      },
      dark: {
        accent: '#5FB8A6',
        accentHover: '#3E8E7E',
        secondary: '#F2A3B0',
        glow: 'rgba(95, 184, 166, 0.35)',
        gradient1: 'rgba(62, 142, 126, 0.22)',
        gradient2: 'rgba(26, 34, 56, 0.7)',
        surface: '#0E1726',
        border: 'rgba(95, 184, 166, 0.2)',
        textMuted: '#A0B0C0',
      },
    },
    motifs: ['Hanok Eaves', 'Celadon Ceramics', 'Mountain Ridge Horizons', 'Neon Reflections'],
    culturalDescription: 'Inspired by traditional Hanok rooflines, jade celadon glazes, and dynamic city lightscapes.',
  },

  france: {
    id: 'france',
    name: 'France',
    countryCode: 'FR',
    coordinates: { lat: 48.8566, lng: 2.3522 }, // Paris
    defaultOriginCoordinates: { lat: 24.7136, lng: 46.6753 },
    tokens: {
      light: {
        accent: '#B84A62', // Bordeaux rose
        accentHover: '#96344A',
        secondary: '#1E293B',
        glow: 'rgba(184, 74, 98, 0.3)',
        gradient1: 'rgba(184, 74, 98, 0.14)',
        gradient2: 'rgba(238, 214, 172, 0.25)', // Warm champagne
        surface: '#FFFFFF',
        border: 'rgba(30, 41, 59, 0.12)',
        textMuted: '#64748B',
      },
      dark: {
        accent: '#D9738A',
        accentHover: '#B84A62',
        secondary: '#F3DFC1',
        glow: 'rgba(217, 115, 138, 0.35)',
        gradient1: 'rgba(184, 74, 98, 0.2)',
        gradient2: 'rgba(30, 41, 59, 0.7)',
        surface: '#121A2A',
        border: 'rgba(217, 115, 138, 0.2)',
        textMuted: '#94A3B8',
      },
    },
    motifs: ['Haussmannian Balconies', 'Seine Reflections', 'Champagne Glow', 'Limestone Textures'],
    culturalDescription: 'Inspired by golden Parisian limestone, Seine river bridges, and warm café atmospheres.',
  },
};

/**
 * Universal destination theme resolver.
 * Maps any country name or code to a curated theme, or creates a harmonious thematic palette.
 */
export function getDestinationTheme(destinationQuery: string): DestinationTheme {
  if (!destinationQuery) {
    return DESTINATION_THEMES.japan;
  }

  const query = destinationQuery.toLowerCase().trim();

  // Check direct matches
  for (const [key, theme] of Object.entries(DESTINATION_THEMES)) {
    if (
      query.includes(key) ||
      query.includes(theme.name.toLowerCase()) ||
      query.includes(theme.countryCode.toLowerCase())
    ) {
      return theme;
    }
  }

  // Country aliases
  if (query.includes('tokyo') || query.includes('kyoto') || query.includes('osaka') || query.includes('nihon')) {
    return DESTINATION_THEMES.japan;
  }
  if (query.includes('riyadh') || query.includes('jeddah') || query.includes('saudi') || query.includes('ksa') || query.includes('السعودية')) {
    return DESTINATION_THEMES.saudi_arabia;
  }
  if (query.includes('istanbul') || query.includes('ankara') || query.includes('turkish') || query.includes('تركيا')) {
    return DESTINATION_THEMES.turkey;
  }
  if (query.includes('london') || query.includes('uk') || query.includes('britain') || query.includes('england') || query.includes('بريطانيا')) {
    return DESTINATION_THEMES.united_kingdom;
  }
  if (query.includes('seoul') || query.includes('korea') || query.includes('busan') || query.includes('كوريا')) {
    return DESTINATION_THEMES.south_korea;
  }
  if (query.includes('paris') || query.includes('france') || query.includes('french') || query.includes('فرنسا')) {
    return DESTINATION_THEMES.france;
  }

  // Generic fallback with computed coordinates for any unknown country/city
  return {
    id: 'global_' + encodeURIComponent(query.slice(0, 10)),
    name: destinationQuery,
    countryCode: 'INT',
    coordinates: { lat: 25.0, lng: 55.0 }, // Middle ground
    defaultOriginCoordinates: { lat: 24.7136, lng: 46.6753 },
    tokens: {
      light: DEFAULT_THEME_COLORS_LIGHT,
      dark: DEFAULT_THEME_COLORS_DARK,
    },
    motifs: ['Global Connections', 'Constellation Lines', 'Warm Cultural Gradients'],
    culturalDescription: `Dynamic theme tailored for ${destinationQuery}.`,
  };
}

/**
 * Known city coordinates for accurate origin / destination globe plotting
 */
export const CITY_COORDINATES: Record<string, { lat: number; lng: number; country: string }> = {
  // Saudi Arabia & Middle East
  riyadh: { lat: 24.7136, lng: 46.6753, country: 'Saudi Arabia' },
  jeddah: { lat: 21.5433, lng: 39.1728, country: 'Saudi Arabia' },
  dammam: { lat: 26.4207, lng: 50.0888, country: 'Saudi Arabia' },
  dubai: { lat: 25.2048, lng: 55.2708, country: 'UAE' },
  doha: { lat: 25.2854, lng: 51.531, country: 'Qatar' },
  cairo: { lat: 30.0444, lng: 31.2357, country: 'Egypt' },
  kuwait: { lat: 29.3759, lng: 47.9774, country: 'Kuwait' },
  muscat: { lat: 23.588, lng: 58.3829, country: 'Oman' },
  manama: { lat: 26.2285, lng: 50.586, country: 'Bahrain' },
  amman: { lat: 31.9454, lng: 35.9284, country: 'Jordan' },

  // Asia & Oceania
  tokyo: { lat: 35.6762, lng: 139.6503, country: 'Japan' },
  osaka: { lat: 34.6937, lng: 135.5023, country: 'Japan' },
  kyoto: { lat: 35.0116, lng: 135.7681, country: 'Japan' },
  seoul: { lat: 37.5665, lng: 126.978, country: 'South Korea' },
  singapore: { lat: 1.3521, lng: 103.8198, country: 'Singapore' },
  kuala_lumpur: { lat: 3.139, lng: 101.6869, country: 'Malaysia' },
  sydney: { lat: -33.8688, lng: 151.2093, country: 'Australia' },
  melbourne: { lat: -37.8136, lng: 144.9631, country: 'Australia' },
  beijing: { lat: 39.9042, lng: 116.4074, country: 'China' },

  // Europe
  london: { lat: 51.5074, lng: -0.1278, country: 'United Kingdom' },
  paris: { lat: 48.8566, lng: 2.3522, country: 'France' },
  berlin: { lat: 52.52, lng: 13.405, country: 'Germany' },
  munich: { lat: 48.1351, lng: 11.582, country: 'Germany' },
  istanbul: { lat: 41.0082, lng: 28.9784, country: 'Turkey' },
  madrid: { lat: 40.4168, lng: -3.7038, country: 'Spain' },
  rome: { lat: 41.9028, lng: 12.4964, country: 'Italy' },
  amsterdam: { lat: 52.3676, lng: 4.9041, country: 'Netherlands' },
  dublin: { lat: 53.3498, lng: -6.2603, country: 'Ireland' },
  vienna: { lat: 48.2082, lng: 16.3738, country: 'Austria' },
  zurich: { lat: 47.3769, lng: 8.5417, country: 'Switzerland' },

  // Americas
  new_york: { lat: 40.7128, lng: -74.006, country: 'United States' },
  san_francisco: { lat: 37.7749, lng: -122.4194, country: 'United States' },
  toronto: { lat: 43.6532, lng: -79.3832, country: 'Canada' },
  vancouver: { lat: 49.2827, lng: -123.1207, country: 'Canada' },
  los_angeles: { lat: 34.0522, lng: -118.2437, country: 'United States' },
  chicago: { lat: 41.8781, lng: -87.6298, country: 'United States' },
  boston: { lat: 42.3601, lng: -71.0589, country: 'United States' },
};

export function resolveCoordinates(cityNameOrCountry: string): { lat: number; lng: number } {
  if (!cityNameOrCountry) return { lat: 24.7136, lng: 46.6753 }; // Riyadh default

  const norm = cityNameOrCountry.toLowerCase().replace(/[^a-z0-9]/g, '');
  for (const [key, val] of Object.entries(CITY_COORDINATES)) {
    const keyNorm = key.replace(/[^a-z0-9]/g, '');
    if (norm.includes(keyNorm) || keyNorm.includes(norm)) {
      return { lat: val.lat, lng: val.lng };
    }
  }

  // Country matches
  if (norm.includes('japan') || norm.includes('tokyo') || norm.includes('اليابان')) return { lat: 35.6762, lng: 139.6503 };
  if (norm.includes('saudi') || norm.includes('ksa') || norm.includes('السعودية')) return { lat: 24.7136, lng: 46.6753 };
  if (norm.includes('turkey') || norm.includes('تركيا')) return { lat: 41.0082, lng: 28.9784 };
  if (norm.includes('uk') || norm.includes('britain') || norm.includes('england') || norm.includes('london')) return { lat: 51.5074, lng: -0.1278 };
  if (norm.includes('korea') || norm.includes('seoul') || norm.includes('كوريا')) return { lat: 37.5665, lng: 126.978 };
  if (norm.includes('france') || norm.includes('paris') || norm.includes('فرنسا')) return { lat: 48.8566, lng: 2.3522 };
  if (norm.includes('germany') || norm.includes('berlin') || norm.includes('المانيا')) return { lat: 52.52, lng: 13.405 };
  if (norm.includes('usa') || norm.includes('america') || norm.includes('unitedstates') || norm.includes('امريكا')) return { lat: 40.7128, lng: -74.006 };
  if (norm.includes('canada') || norm.includes('كندا')) return { lat: 43.6532, lng: -79.3832 };
  if (norm.includes('australia') || norm.includes('استراليا')) return { lat: -33.8688, lng: 151.2093 };

  return { lat: 35.6762, lng: 139.6503 }; // Default Japan if unspecified
}
