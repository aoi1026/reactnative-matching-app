/**
 * デザイントークン (Design tokens)
 *
 * 介護領域のサービスのため、以下を重視:
 * - 高コントラスト・大きめの文字（高齢者/ご家族の可読性）
 * - 落ち着いた・信頼感のあるカラー（ティール×ウォームアクセント）
 * - 十分なタップ領域（最低44pt）
 */

export const colors = {
  // Brand
  primary: '#0E7C7B',
  primaryDark: '#0A5C5B',
  primaryLight: '#5BB3AE',
  primarySoft: '#E3F2F1',

  // Accent (warm — 安心感・人のあたたかさ)
  accent: '#F2994A',
  accentDark: '#D97E2E',
  accentSoft: '#FCEBD9',

  // Semantic
  success: '#2E9E5B',
  successSoft: '#E4F4EA',
  warning: '#E6A817',
  warningSoft: '#FBF1D8',
  danger: '#D64545',
  dangerSoft: '#FBE4E4',
  info: '#2D6CDF',
  infoSoft: '#E4ECFB',

  // Neutrals
  text: '#1A2B33',
  textSecondary: '#54646D',
  textMuted: '#8A99A0',
  border: '#E3E9EC',
  borderStrong: '#CBD5DA',
  background: '#F6F9F9',
  surface: '#FFFFFF',
  surfaceAlt: '#EFF4F4',
  overlay: 'rgba(16, 33, 38, 0.45)',

  white: '#FFFFFF',
  black: '#000000',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 56,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 28,
  full: 999,
} as const;

export const fontSize = {
  xs: 12,
  sm: 13,
  base: 15,
  md: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 28,
  '4xl': 34,
} as const;

export const fontWeight = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

export const shadow = {
  sm: {
    shadowColor: '#0E2A2E',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 1,
  },
  md: {
    shadowColor: '#0E2A2E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  lg: {
    shadowColor: '#0E2A2E',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 8,
  },
} as const;

export const theme = { colors, spacing, radius, fontSize, fontWeight, shadow };
export type Theme = typeof theme;
