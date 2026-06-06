'use client';

import { useEffect } from 'react';
import { ConfigProvider, theme as antdTheme } from 'antd';
import { useThemeStore } from './theme-store';
import { themeTokens } from './tokens';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const tokens = themeTokens;

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('dark');
  }, []);

  return (
    <ConfigProvider
      theme={{
        algorithm: antdTheme.darkAlgorithm,
        token: {
          // Neon Protocol - Primary (Cyan)
          colorPrimary: tokens.primary,
          colorPrimaryHover: tokens.primaryDim,
          colorPrimaryActive: tokens.primaryFixed,
          colorPrimaryBg: tokens.surfaceContainer,
          colorPrimaryBgHover: tokens.surfaceContainerHigh,
          colorPrimaryBorder: tokens.primary,
          colorPrimaryText: tokens.primary,
          colorPrimaryTextHover: tokens.primaryLight,

          // Functional colors
          colorSuccess: tokens.success,
          colorWarning: tokens.warning,
          colorError: tokens.error,
          colorInfo: tokens.info,

          // Backgrounds
          colorBgBase: tokens.surface,
          colorBgContainer: tokens.surfaceContainer,
          colorBgElevated: tokens.surfaceContainerHigh,
          colorBgLayout: tokens.background,
          colorBgSpotlight: tokens.surfaceContainerHighest,

          // Text
          colorTextBase: tokens.text,
          colorText: tokens.onSurface,
          colorTextSecondary: tokens.textSecondary,
          colorTextTertiary: tokens.textMuted,
          colorTextQuaternary: tokens.outlineVariant,

          // Borders
          colorBorder: tokens.outline,
          colorBorderSecondary: tokens.outlineVariant,

          // Border radius (Neon Protocol: 8px for buttons/inputs)
          borderRadius: 8,
          borderRadiusLG: 12,
          borderRadiusSM: 4,

          // Neon glow focus
          controlOutline: tokens.focusRing,
        },
        components: {
          Button: {
            primaryShadow: tokens.shadowNeon,
          },
          Input: {
            activeShadow: tokens.shadowLight,
          },
          Card: {
            colorBgContainer: tokens.surfaceContainerLow,
          },
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
}
