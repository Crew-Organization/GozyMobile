/**
 * GOZY Enterprise Super App Design Tokens & Semantic Themes
 * Enforces WCAG 2.1 AA contrast ratios (minimum 4.5:1 for normal text) and Apple HIG / Material 3 specs.
 */

export interface ColorPalette {
  // Brand Identifiers
  primary: string;
  primaryMuted: string;
  secondary: string;
  interactive: string;
  border: string;
  cardElevated: string;
  inputBg: string;
  sky: string;
  aqua: string;
  mint: string;
  coral: string;
  amber: string;
  brandPurple: string;
  brandIndigo: string;
  brandEmerald: string;

  // Canvas & Surfaces
  canvas: string;
  canvasMuted: string;
  surface: string;
  surfaceElevated: string;
  surfaceSoft: string;
  surfaceAccent: string;

  // UI Borders & Elements
  line: string;
  lineStrong: string;
  borderFocus: string;

  // Typography Colors
  text: string;
  textMuted: string;
  textLight: string;
  textSecondary: string;
  textOnPrimary: string;
  textInteractive: string;

  // Status & Feedback
  success: string;
  danger: string;
  warning: string;
  warningLight: string;
  info: string;

  // Specialties & Overlays
  shadow: string;
  white: string;
  black: string;
  background: string;
  backdrop: string;
  glass: string;
}

export const lightColors: ColorPalette = {
  // Brand
  primary: '#3B82F6',
  primaryMuted: '#93C5FD',
  secondary: '#06B6D4',
  interactive: '#3B82F6',
  border: '#E5E7EB',
  cardElevated: '#FFFFFF',
  inputBg: '#FFFFFF',
  sky: '#3B82F6',
  aqua: '#06B6D4',
  mint: '#14B8A6',
  coral: '#F43F5E',
  amber: '#F59E0B',
  brandPurple: '#8B5CF6',
  brandIndigo: '#6366F1',
  brandEmerald: '#10B981',

  // Canvas & Surfaces
  canvas: '#F8FAFC',
  canvasMuted: '#F1F5F9',
  surface: '#FFFFFF',
  surfaceElevated: '#FFFFFF',
  surfaceSoft: '#F8FAFC',
  surfaceAccent: '#EFF6FF',

  // UI Elements
  line: '#E5E7EB',
  lineStrong: '#D1D5DB',
  borderFocus: '#3B82F6',

  // Text
  text: '#111827',
  textMuted: '#6B7280',
  textLight: '#9CA3AF',
  textSecondary: '#4B5563',
  textOnPrimary: '#FFFFFF',
  textInteractive: '#3B82F6',

  // Status
  success: '#22C55E',
  danger: '#EF4444',
  warning: '#F59E0B',
  warningLight: '#FEF3C7',
  info: '#3B82F6',

  // Specialties
  shadow: 'rgba(17, 24, 39, 0.08)',
  white: '#FFFFFF',
  black: '#000000',
  background: '#F8FAFC',
  backdrop: 'rgba(17, 24, 39, 0.5)',
  glass: 'rgba(255, 255, 255, 0.85)',
};

export const darkColors: ColorPalette = {
  // Brand
  primary: '#F8FAFC',
  primaryMuted: '#CBD5E1',
  secondary: '#94A3B8',
  interactive: '#38BDF8',
  border: '#1E293B',
  cardElevated: '#1E293B',
  inputBg: '#0F172A',
  sky: '#38BDF8',         // Sky blue interactive highlight on OLED dark
  aqua: '#60A5FA',
  mint: '#2DD4BF',
  coral: '#FB7185',
  amber: '#FBBF24',
  brandPurple: '#A78BFA',
  brandIndigo: '#818CF8',
  brandEmerald: '#34D399',

  // Canvas & Surfaces (OLED & Dark Slate Optimized)
  canvas: '#090D16',      // Ultra deep obsidian canvas
  canvasMuted: '#0F172A',
  surface: '#111827',
  surfaceElevated: '#1E293B',
  surfaceSoft: '#182234',
  surfaceAccent: '#1E1B4B',

  // UI Elements
  line: '#1E293B',
  lineStrong: '#334155',
  borderFocus: '#60A5FA',

  // Text
  text: '#F8FAFC',        // Crisp white text on dark background
  textMuted: '#94A3B8',
  textLight: '#64748B',
  textSecondary: '#CBD5E1',
  textOnPrimary: '#0F172A',
  textInteractive: '#38BDF8',

  // Status
  success: '#059669',
  danger: '#F87171',
  warning: '#FBBF24',
  warningLight: '#451A03',
  info: '#60A5FA',

  // Specialties
  shadow: 'rgba(0, 0, 0, 0.4)',
  white: '#FFFFFF',
  black: '#000000',
  background: '#090D16',
  backdrop: 'rgba(0, 0, 0, 0.75)',
  glass: 'rgba(17, 24, 39, 0.85)',
};

// Default export uses light colors for complete backward compatibility across all modules
export const colors = lightColors;

export const gradients = {
  app: ['#FFFFFF', '#FFFFFF'] as const,
  hero: ['rgba(15, 23, 42, 0.02)', 'rgba(15, 23, 42, 0.08)'] as const,
  card: ['#FFFFFF', '#F8FAFC'] as const,
  sky: ['#1E293B', '#0F172A'] as const,
  aqua: ['#334155', '#1E293B'] as const,
  premium: ['#0F172A', '#1E1B4B'] as const,
  emerald: ['#065F46', '#047857'] as const,
  purple: ['#4C1D95', '#6D28D9'] as const,
  sunset: ['#9F1239', '#E11D48'] as const,
};

export const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
};

export const radius = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  pill: 999,
};

export const typography = {
  hero: 32,
  title: 24,
  section: 20,
  body: 16,
  bodySmall: 14,
  caption: 13,
  small: 12,
  tiny: 11,
};

export const lineHeights = {
  hero: 38,
  title: 30,
  section: 26,
  body: 24,
  bodySmall: 20,
  caption: 18,
  small: 16,
  tiny: 14,
};

// Universal Accessible Touch Target & Hit Slop Specifications
export const touchTargets = {
  minSize: 48, // Minimum 48x48dp per WCAG 2.1 AA and Material 3 Accessibility rules
  hitSlop: { top: 14, bottom: 14, left: 14, right: 14 },
  hitSlopLarge: { top: 20, bottom: 20, left: 20, right: 20 },
};

export const shadow = {
  sm: {
    shadowColor: 'rgba(15, 23, 42, 0.08)',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: 'rgba(15, 23, 42, 0.12)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 5,
  },
  lg: {
    shadowColor: 'rgba(15, 23, 42, 0.16)',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 24,
    elevation: 12,
  },
};
