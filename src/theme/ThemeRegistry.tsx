'use client';

import { createContext, useContext, useState, useEffect, ReactNode, useMemo } from 'react';
import {
  ThemeProvider,
  createTheme,
  responsiveFontSizes,
  alpha,
  darken,
} from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { brandColors, brandTokens, alphaLevels, MONO_FONT_FAMILY } from './tokens';

declare module '@mui/material/styles' {
  interface TypographyVariants {
    monoFontFamily: string;
  }
  interface TypographyVariantsOptions {
    monoFontFamily?: string;
  }
}

/**
 * BRAND COLOR LOCK:
 * This file uses ONLY the 4 official hex values from brandColors/brandTokens.
 * All variants are derived using alpha(), lighten(), or darken().
 */

type ThemeMode = 'light' | 'dark';

interface ThemeContextType {
  mode: ThemeMode;
  toggleMode: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function useThemeMode(): ThemeContextType {
  const context = useContext(ThemeContext);
  // Return default values for SSR/static export
  if (!context) {
    return {
      mode: 'light',
      toggleMode: () => {},
    };
  }
  return context;
}

const fontFamily =
  'var(--font-inter), -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

function createAppTheme(mode: ThemeMode) {
  const isLight = mode === 'light';
  const modePalette = brandTokens.palette[mode];
  const focusColor = isLight ? brandColors.primary : brandColors.secondary;

  const hoverBg = isLight
    ? alpha(brandColors.primary, alphaLevels.hoverStrong)
    : alpha(brandColors.secondary, alphaLevels.selected);
  const selectedBg = isLight
    ? alpha(brandColors.primary, alphaLevels.selectedStrong)
    : alpha(brandColors.secondary, alphaLevels.selectedDarkStrong);

  const baseTheme = createTheme({
    palette: {
      mode,
      ...modePalette,
      action: {
        hover: hoverBg,
        selected: selectedBg,
        disabled: modePalette.text.disabled,
        disabledBackground: isLight
          ? alpha(brandColors.black, alphaLevels.disabledBg)
          : alpha(brandColors.white, alphaLevels.disabledBg),
      },
    },
    typography: {
      fontFamily,
      monoFontFamily: MONO_FONT_FAMILY,
      h1: {
        fontSize: '2rem',
        lineHeight: 1.2,
        fontWeight: 700,
        letterSpacing: '-0.02em',
        textWrap: 'balance',
      },
      h2: {
        fontSize: '1.5rem',
        lineHeight: 1.25,
        fontWeight: 700,
        letterSpacing: '-0.015em',
        textWrap: 'balance',
      },
      h3: {
        fontSize: '1.25rem',
        lineHeight: 1.3,
        fontWeight: 600,
        letterSpacing: '-0.01em',
      },
      h4: {
        fontSize: '1.125rem',
        lineHeight: 1.35,
        fontWeight: 600,
      },
      h5: {
        fontSize: '1rem',
        lineHeight: 1.4,
        fontWeight: 600,
      },
      h6: {
        fontSize: '1rem',
        lineHeight: 1.4,
        fontWeight: 600,
      },
      button: {
        textTransform: 'none',
        fontWeight: 600,
      },
      overline: {
        fontFamily: MONO_FONT_FAMILY,
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        fontWeight: 600,
      },
      caption: {
        letterSpacing: '0.01em',
      },
    },
    shape: {
      borderRadius: 10,
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: modePalette.background.default,
            color: modePalette.text.primary,
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            boxShadow: 'none',
            '&:hover': {
              boxShadow: 'none',
            },
            '&.Mui-focusVisible, &:focus-visible': {
              outline: '2px solid',
              outlineColor: focusColor,
              outlineOffset: 2,
            },
          },
          containedPrimary: isLight
            ? {
                boxShadow: 'none',
                '&:hover': {
                  boxShadow: 'none',
                },
              }
            : {
                backgroundColor: brandColors.primary,
                color: brandColors.white,
                boxShadow: 'none',
                '&:hover': {
                  boxShadow: 'none',
                },
                '@media (hover: hover)': {
                  '&:hover': {
                    backgroundColor: darken(brandColors.primary, 0.2),
                    boxShadow: 'none',
                  },
                },
              },
          containedSecondary: {
            color: brandColors.black,
            boxShadow: 'none',
            '&:hover': {
              boxShadow: 'none',
            },
          },
          outlinedPrimary: isLight
            ? {}
            : {
                color: brandColors.secondary,
                borderColor: alpha(brandColors.secondary, 0.5),
                '@media (hover: hover)': {
                  '&:hover': {
                    borderColor: brandColors.secondary,
                    backgroundColor: alpha(brandColors.secondary, alphaLevels.hoverStrong),
                  },
                },
              },
          outlinedSecondary: {
            borderColor: brandColors.secondary,
            color: isLight ? brandColors.primary : brandColors.secondary,
            '@media (hover: hover)': {
              '&:hover': {
                borderColor: brandColors.secondary,
                backgroundColor: alpha(brandColors.secondary, alphaLevels.accentBg),
              },
            },
          },
          textSecondary: isLight
            ? {}
            : {
                color: brandColors.secondary,
              },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            boxShadow: 'none',
            backgroundImage: 'none',
            backgroundColor: modePalette.background.paper,
            border: `1px solid ${modePalette.divider}`,
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: modePalette.background.default,
            color: modePalette.text.primary,
            borderBottom: `1px solid ${modePalette.divider}`,
            boxShadow: 'none',
            backgroundImage: 'none',
          },
        },
      },
      MuiLink: {
        styleOverrides: {
          root: {
            color: isLight ? brandColors.primary : brandColors.secondary,
            textDecoration: 'none',
            '&:hover': {
              textDecoration: 'underline',
            },
            '&.Mui-focusVisible, &:focus-visible': {
              outline: '2px solid',
              outlineColor: focusColor,
              outlineOffset: 2,
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            backgroundColor: alpha(brandColors.secondary, alphaLevels.accentChip),
            color: isLight ? brandColors.primary : brandColors.secondary,
            fontWeight: 500,
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            '&:hover': {
              backgroundColor: hoverBg,
            },
            '&.Mui-focusVisible, &:focus-visible': {
              outline: '2px solid',
              outlineColor: focusColor,
              outlineOffset: 2,
            },
          },
        },
      },
    },
  });

  return responsiveFontSizes(baseTheme, {
    disableAlign: true,
    variants: ['h1', 'h2', 'h3', 'h4'],
  });
}

interface ThemeRegistryProps {
  children: ReactNode;
}

export default function ThemeRegistry({ children }: ThemeRegistryProps) {
  const [mode, setMode] = useState<ThemeMode>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedMode = localStorage.getItem('theme-mode') as ThemeMode | null;
    if (savedMode && (savedMode === 'light' || savedMode === 'dark')) {
      setMode(savedMode);
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setMode(prefersDark ? 'dark' : 'light');
    }
  }, []);

  const toggleMode = () => {
    setMode((prevMode) => {
      const newMode = prevMode === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme-mode', newMode);
      return newMode;
    });
  };

  const theme = useMemo(() => createAppTheme(mode), [mode]);
  const contextValue = useMemo(() => ({ mode, toggleMode }), [mode]);

  if (!mounted) {
    return (
      <ThemeProvider theme={createAppTheme('light')}>
        <CssBaseline />
        <div style={{ visibility: 'hidden' }}>{children}</div>
      </ThemeProvider>
    );
  }

  return (
    <ThemeContext.Provider value={contextValue}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
}

// Export helpers for components that need design tokens
export { brandColors, brandTokens, alphaLevels, MONO_FONT_FAMILY } from './tokens';
