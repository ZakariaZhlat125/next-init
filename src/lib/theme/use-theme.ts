'use client';

import { useState } from 'react';
import { themeTokens, neonShadows } from './tokens';

export type ThemeMode = 'dark' | 'light';

export function useTheme() {
  const [mode, setMode] = useState<ThemeMode>('dark');
  const tokens = themeTokens;
  const shadows = neonShadows;

  const toggleTheme = () => {
    setMode(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const setTheme = (newMode: ThemeMode) => {
    setMode(newMode);
  };

  return {
    toggleTheme,
    setTheme,
    tokens,
    shadows,
    isDark: mode === 'dark',
    isLight: mode === 'light',
    mode,
  };
}
