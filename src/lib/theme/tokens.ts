export const themeTokens = {
  // Neon Protocol - Primary (Cyan)
  primary: '#00f2ff',
  primaryLight: '#e1fdff',
  primaryDim: '#00dbe7',
  primaryFixed: '#74f5ff',
  onPrimary: '#00363a',
  onPrimaryContainer: '#006a71',
  inversePrimary: '#00696f',

  // Neon Protocol - Secondary (Purple)
  secondary: '#ecb1ff',
  secondaryContainer: '#d05bff',
  secondaryFixed: '#f9d8ff',
  secondaryFixedDim: '#ecb1ff',
  onSecondary: '#520070',
  onSecondaryContainer: '#480063',

  // Neon Protocol - Tertiary
  tertiary: '#f9f6ff',
  tertiaryContainer: '#dcd9e5',
  onTertiary: '#302f39',
  onTertiaryContainer: '#605e69',

  // Neon Protocol - Surfaces
  surface: '#121414',
  surfaceDim: '#121414',
  surfaceBright: '#38393a',
  surfaceContainerLowest: '#0c0f0f',
  surfaceContainerLow: '#1a1c1c',
  surfaceContainer: '#1e2020',
  surfaceContainerHigh: '#282a2b',
  surfaceContainerHighest: '#333535',
  surfaceTint: '#00dbe7',
  surfaceVariant: '#333535',

  // Neon Protocol - On Surface
  onSurface: '#e2e2e2',
  onSurfaceVariant: '#b9cacb',
  inverseSurface: '#e2e2e2',
  inverseOnSurface: '#2f3131',

  // Neon Protocol - Background
  background: '#121414',
  onBackground: '#e2e2e2',

  // Neon Protocol - Outline
  outline: '#849495',
  outlineVariant: '#3a494b',

  // Neon Protocol - Error
  error: '#ffb4ab',
  errorContainer: '#93000a',
  onError: '#690005',
  onErrorContainer: '#ffdad6',

  // Functional colors
  success: '#10b981',
  warning: '#d97706',
  info: '#00dbe7',

  // Text
  text: '#e2e2e2',
  textSecondary: '#b9cacb',
  textMuted: '#849495',

  // Shadows - Neon Glow
  shadowLight: '0px 0px 8px rgba(0, 242, 255, 0.15)',
  shadowNeon: '0px 0px 20px rgba(0, 242, 255, 0.3)',
  shadowSecondary: '0px 0px 20px rgba(224, 91, 255, 0.2)',
  focusRing: 'rgba(0, 242, 255, 0.35)',
};

export const spacing = {
  xs: '4px',
  sm: '12px',
  md: '24px',
  lg: '48px',
  xl: '80px',
  gutter: '24px',
  margin: '32px',
};

export const borderRadius = {
  xs: '0.25rem',
  sm: '0.5rem',
  md: '0.75rem',
  lg: '1rem',
  xl: '1.5rem',
  full: '9999px',
};

export const neonShadows = {
  sm: '0px 0px 8px rgba(0, 242, 255, 0.15)',
  default: '0px 0px 20px rgba(0, 242, 255, 0.3)',
  lg: '0px 0px 32px rgba(0, 242, 255, 0.4)',
  secondary: '0px 0px 20px rgba(224, 91, 255, 0.2)',
};

export type ThemeTokens = typeof themeTokens;
