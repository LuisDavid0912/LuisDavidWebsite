import { alpha, darken, lighten } from '@mui/material/styles';

/**
 * Design Tokens - Luis David Official Brand Colors
 *
 * BRAND COLOR LOCK (Non-Negotiable):
 * Official brand colors:
 * - #012fd6 (primary/Azul Rey)
 * - #85CED1 (secondary/Pantone)
 * - #F0EEE9 (white)
 * - #000000 (black)
 *
 * Modo Contenido support colors (only allowed in `contenidoColors` below):
 * - #111214 (tinta)
 * - #16171A (oscuro)
 * - #0C1944 (azulNoche)
 * - #E5484D (rojoAlerta)
 * - #5E5E5E (grisTexto)
 * - #E1E1E1 (borde)
 * - #DDDFE7 (consejo)
 * - #E4E2DC (rejilla)
 *
 * All other colors MUST be derived using alpha(), lighten(), or darken().
 */

// ============================================
// OFFICIAL BRAND COLORS (IMMUTABLE)
// ============================================
export const brandColors = {
  primary: '#012fd6',
  secondary: '#85CED1',
  white: '#F0EEE9',
  black: '#000000',
} as const;

// ============================================
// MODO CONTENIDO SUPPORT COLORS
// ============================================
export const contenidoColors = {
  tinta: '#111214',
  oscuro: '#16171A',
  azulNoche: '#0C1944',
  rojoAlerta: '#E5484D',
  grisTexto: '#5E5E5E',
  borde: '#E1E1E1',
  consejo: '#DDDFE7',
  rejilla: '#E4E2DC',
} as const;

export const contenidoTokens = {
  colors: contenidoColors,
  derived: {
    superficieClara: lighten(brandColors.white, 1),
    pildoraGris: darken(brandColors.white, 0.038),
    burbujaClienteClara: darken(brandColors.white, 0.017),
    textoSecundarioOscuro: alpha(brandColors.white, 0.72),
    bordeOscuroSutil: alpha(brandColors.white, 0.12),
    rejillaOscura: alpha(brandColors.white, 0.06),
    burbujaClienteOscura: alpha(brandColors.white, 0.08),
    pildoraGrisOscura: alpha(brandColors.white, 0.12),
  },
  fonts: {
    display: 'var(--font-anton), Impact, sans-serif',
    accent: 'var(--font-playfair), Georgia, serif',
    mono: 'var(--font-jetbrains-mono), ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
    body: 'var(--font-inter), -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  radii: {
    tarjeta: 20,
    bloqueOscuro: 20,
    chat: 18,
    paso: 16,
    resaltado: 14,
    boton: 14,
    foto: 24,
    burbuja: 12,
    pildora: 999,
  },
  grid: {
    size: 64,
    lineWidth: 1.5,
  },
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
export type ContenidoColors = typeof contenidoColors;
export type ContenidoTokens = typeof contenidoTokens;
