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
    bg: dark ? '#0a0f1e' : '#f8fafc',
    card: dark ? '#111827' : '#ffffff',
    chip: dark ? '#1f2937' : '#f1f5f9',
    cardLine: dark ? '#1f2937' : '#e2e8f0',
    ink: dark ? '#f9fafb' : '#0f172a',
    white: '#ffffff',
    muted: dark ? '#9ca3af' : '#64748b',
    faint: dark ? '#9ca3af' : '#64748b',
    placeholder: dark ? '#4b5563' : '#94a3b8',
    border: dark ? 'rgba(99,102,241,0.1)' : '#e2e8f0',
    line: dark ? 'rgba(255,255,255,0.08)' : '#e2e8f0',
    divider: dark ? 'rgba(249,250,251,0.06)' : '#eef1f6',
    seg: dark ? 'rgba(249,250,251,0.08)' : '#e2e8f0',
    indigo: '#6366f1',
    purple: '#8b5cf6',
    green: '#10b981',
    amber: '#f59e0b',
    cyan: '#06b6d4',
    red: '#ef4444',
    grey: '#4b5563',
    badgeText: dark ? '#0a0f1e' : '#ffffff',
    danger: '#ef4444',
    success: '#10b981',
    signal: '#f59e0b',
    field: dark ? '#111827' : '#f1f5f9',
    codeBox: dark ? '#1f2937' : '#f1f5f9',
    rowLine: dark ? 'rgba(249,250,251,0.04)' : '#eef1f6',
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
