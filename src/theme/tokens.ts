import { alpha, darken, lighten } from '@mui/material/styles';

/**
 * Design Tokens - Luis David Official Brand Colors
 *
 * BRAND COLOR LOCK (Non-Negotiable):
 * The only hex codes allowed in the entire repo are:
 * - #012fd6 (primary/Azul Rey)
 * - #0efff8 (secondary/Cyan)
 * - #F0EEE9 (white)
 * - #000000 (black)
 *
 * All other colors MUST be derived using alpha(), lighten(), or darken()
 * applied to these 4 official colors.
 */

// ============================================
// OFFICIAL BRAND COLORS (IMMUTABLE)
// These are the ONLY hex values allowed in the entire repo.
// ============================================
export const brandColors = {
  primary: '#012fd6',
  secondary: '#0efff8',
  white: '#F0EEE9',
  black: '#000000',
} as const;

export const MONO_FONT_FAMILY =
  'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace' as const;

export const brandTokens = {
  colors: brandColors,
  palette: {
    light: {
      primary: {
        main: brandColors.primary,
        light: lighten(brandColors.primary, 0.2),
        dark: darken(brandColors.primary, 0.2),
        contrastText: brandColors.white,
      },
      secondary: {
        main: brandColors.secondary,
        light: lighten(brandColors.secondary, 0.1),
        dark: darken(brandColors.secondary, 0.2),
        contrastText: brandColors.black,
      },
      background: {
        default: brandColors.white,
        paper: lighten(brandColors.white, 0.5),
      },
      text: {
        primary: brandColors.black,
        secondary: alpha(brandColors.black, 0.7),
        disabled: alpha(brandColors.black, 0.38),
      },
      divider: alpha(brandColors.black, 0.12),
    },
    dark: {
      primary: {
        main: lighten(brandColors.primary, 0.25),
        light: lighten(brandColors.primary, 0.4),
        dark: brandColors.primary,
        contrastText: brandColors.white,
      },
      secondary: {
        main: brandColors.secondary,
        light: lighten(brandColors.secondary, 0.1),
        dark: darken(brandColors.secondary, 0.2),
        contrastText: brandColors.black,
      },
      background: {
        default: brandColors.black,
        paper: lighten(brandColors.black, 0.08),
      },
      text: {
        primary: brandColors.white,
        secondary: alpha(brandColors.white, 0.7),
        disabled: alpha(brandColors.white, 0.38),
      },
      divider: alpha(brandColors.white, 0.12),
    },
  },
} as const;

// ============================================
// ALPHA VALUES FOR TOKENS (Legacy consumers)
// ============================================
export const alphaLevels = {
  // Background paper/surface levels
  paperLight: 0.02,      // black @ 2%
  paperDark: 0.05,       // white @ 5%
  altLight: 0.03,        // black @ 3%
  altDark: 0.08,         // white @ 8%
  elevated: 0.08,        // white @ 8% (dark mode only)

  // Text transparencies
  textSecondary: 0.7,
  textMuted: 0.5,

  // Borders
  borderLight: 0.12,
  borderSubtle: 0.08,
  borderDark: 0.15,
  borderDarkSubtle: 0.1,

  // Actions
  hover: 0.06,
  hoverStrong: 0.08,
  selected: 0.1,
  selectedStrong: 0.12,
  selectedDarkStrong: 0.15,
  disabled: 0.26,
  disabledDark: 0.3,
  disabledBg: 0.12,

  // Shadows
  shadowPrimary: 0.1,
  shadowPrimaryHover: 0.2,
  shadowButton: 0.3,
  shadowDark: 0.4,
  shadowDarkSecondary: 0.3,
  shadowSecondaryHover: 0.2,
  shadowSecondaryButton: 0.25,

  // Accents
  accentGlow: 0.4,
  accentBg: 0.15,
  accentChip: 0.2,

  // AppBar
  appBarLight: 0.95,
  appBarDark: 0.95,

  // Gradients
  gradientSubtle: 0.03,
  gradientSecondary: 0.05,
} as const;

export type BrandColors = typeof brandColors;
export type BrandTokens = typeof brandTokens;
export type AlphaLevels = typeof alphaLevels;
