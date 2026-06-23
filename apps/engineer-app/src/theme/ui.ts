import { useThemeMode } from '@servora/mobile-shared';

/**
 * Shared Figma palette for the customer app — theme-aware neutrals + constant
 * accents. Every screen calls useUI() so the Profile → Appearance toggle flips
 * the whole app between the Figma dark and light variants.
 */
export interface UI {
  dark: boolean;
  // neutrals (flip with mode)
  bg: string;
  card: string;
  chip: string;
  cardLine: string;
  ink: string;
  white: string;
  muted: string;
  faint: string;
  placeholder: string;
  border: string;
  line: string;
  divider: string;
  seg: string;
  // accents (constant)
  indigo: string;
  purple: string;
  green: string;
  amber: string;
  cyan: string;
  red: string;
  grey: string;
  badgeText: string; // text on a solid accent badge
  // aliases used by various screens
  danger: string;
  success: string;
  signal: string;
  field: string;
  codeBox: string;
  rowLine: string;
}

export function uiFor(dark: boolean): UI {
  return {
    dark,
    bg: dark ? '#0d0d1a' : '#f5f3ff',
    card: dark ? '#13132a' : '#ffffff',
    chip: dark ? '#1c1c38' : '#ede9fe',
    cardLine: dark ? '#1c1c38' : '#ddd6fe',
    ink: dark ? '#f9fafb' : '#1e1b4b',
    white: '#ffffff',
    muted: dark ? '#8b8bad' : '#6d6d9a',
    faint: dark ? '#8b8bad' : '#6d6d9a',
    placeholder: dark ? '#4a4a6a' : '#a5b4fc',
    border: dark ? 'rgba(168,85,247,0.15)' : '#ddd6fe',
    line: dark ? 'rgba(255,255,255,0.06)' : '#ddd6fe',
    divider: dark ? 'rgba(249,250,251,0.05)' : '#ede9fe',
    seg: dark ? 'rgba(249,250,251,0.07)' : '#ede9fe',
    indigo: '#22d3ee',   // cyan as primary accent
    purple: '#a855f7',
    green: '#10b981',
    amber: '#f59e0b',
    cyan: '#22d3ee',
    red: '#ef4444',
    grey: '#4b5563',
    badgeText: dark ? '#0d0d1a' : '#ffffff',
    danger: '#ef4444',
    success: '#10b981',
    signal: '#f59e0b',
    field: dark ? '#13132a' : '#ede9fe',
    codeBox: dark ? '#1c1c38' : '#ede9fe',
    rowLine: dark ? 'rgba(249,250,251,0.04)' : '#f0ebff',
  };
}

export function useUI(): UI {
  const { mode } = useThemeMode();
  return uiFor(mode === 'dark');
}

/** Subtle card shadow in light mode only (dark uses borders). */
export function cardShadow(dark: boolean) {
  if (dark) return {};
  return { shadowColor: '#0f172a', shadowOpacity: 0.05, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 2 };
}
