'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { DestinationTheme } from '@/types';
import { DESTINATION_THEMES, getDestinationTheme } from '@/lib/themes/destinations';

export type ColorMode = 'light' | 'dark' | 'system';

interface ThemeContextType {
  colorMode: ColorMode;
  resolvedMode: 'light' | 'dark';
  setColorMode: (mode: ColorMode) => void;
  destinationTheme: DestinationTheme;
  setDestination: (destinationName: string) => void;
  reducedMotion: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [colorMode, setColorModeState] = useState<ColorMode>('system');
  const [resolvedMode, setResolvedMode] = useState<'light' | 'dark'>('dark');
  const [destinationTheme, setDestinationTheme] = useState<DestinationTheme>(DESTINATION_THEMES.japan);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Read saved theme & reduced motion preference
  useEffect(() => {
    const savedMode = localStorage.getItem('wasl_theme_mode') as ColorMode | null;
    if (savedMode) setColorModeState(savedMode);

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    setReducedMotion(motionQuery.matches);

    const handleSystemChange = () => {
      if (colorMode === 'system') {
        const isDark = mediaQuery.matches;
        setResolvedMode(isDark ? 'dark' : 'light');
      }
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleSystemChange);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      mediaQuery.removeEventListener('change', handleSystemChange);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, [colorMode]);

  // Compute resolved mode
  useEffect(() => {
    let mode: 'light' | 'dark' = 'dark';
    if (colorMode === 'system') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      mode = prefersDark ? 'dark' : 'light';
    } else {
      mode = colorMode;
    }
    setResolvedMode(mode);

    if (mode === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [colorMode]);

  // Apply CSS custom properties for destination theme tokens
  useEffect(() => {
    const root = document.documentElement;
    const tokens = resolvedMode === 'dark' ? destinationTheme.tokens.dark : destinationTheme.tokens.light;

    root.style.setProperty('--dest-accent', tokens.accent);
    root.style.setProperty('--dest-accent-hover', tokens.accentHover);
    root.style.setProperty('--dest-secondary', tokens.secondary);
    root.style.setProperty('--dest-glow', tokens.glow);
    root.style.setProperty('--dest-grad-1', tokens.gradient1);
    root.style.setProperty('--dest-grad-2', tokens.gradient2);
    root.style.setProperty('--dest-surface', tokens.surface);
    root.style.setProperty('--dest-border', tokens.border);
  }, [destinationTheme, resolvedMode]);

  const setColorMode = (mode: ColorMode) => {
    setColorModeState(mode);
    localStorage.setItem('wasl_theme_mode', mode);
  };

  const setDestination = (destinationName: string) => {
    const theme = getDestinationTheme(destinationName);
    setDestinationTheme(theme);
  };

  return (
    <ThemeContext.Provider
      value={{
        colorMode,
        resolvedMode,
        setColorMode,
        destinationTheme,
        setDestination,
        reducedMotion,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
