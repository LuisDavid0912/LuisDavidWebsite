'use client';

import { forwardRef, type ReactNode } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useTheme, type SxProps, type Theme } from '@mui/material/styles';
import { brandColors, contenidoColors, contenidoTokens } from '@/theme/tokens';

export interface TitularProps {
  texto: string;
  acento?: string;
  variante?: 'claro' | 'oscuro';
  nivel?: 'hero' | 'seccion';
  component?: 'h1' | 'h2' | 'h3';
  tabIndex?: number;
  children?: ReactNode;
  sx?: SxProps<Theme>;
}

/**
 * Titular de impacto en Anton mayúsculas con palabra de acento opcional.
 * En claro usa Playfair Display cursiva azul; sobre oscuro o azul usa Anton cian.
 */
const Titular = forwardRef<HTMLHeadingElement, TitularProps>(function Titular(
  {
    texto,
    acento,
    variante = 'claro',
    nivel = 'seccion',
    component,
    tabIndex,
    children,
    sx,
  },
  ref,
) {
  const theme = useTheme();
  const useDarkStyle = variante === 'oscuro' || theme.palette.mode === 'dark';
  const resolvedComponent = component ?? (nivel === 'hero' ? 'h1' : 'h2');

  return (
    <Typography
      ref={ref}
      component={resolvedComponent}
      tabIndex={tabIndex}
      sx={[
        {
          fontFamily: contenidoTokens.fonts.display,
          fontWeight: 400,
          textTransform: 'uppercase',
          lineHeight: { xs: 1.16, md: 1.12 },
          letterSpacing: '0.005em',
          pt: '0.2em',
          fontSize:
            nivel === 'hero'
              ? 'clamp(2.75rem, 7.6vw, 6.75rem)'
              : 'clamp(1.875rem, 4.8vw, 4rem)',
          color: useDarkStyle
            ? contenidoTokens.derived.superficieClara
            : contenidoColors.tinta,
          m: 0,
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {texto}
      {acento ? (
        <>
          {' '}
          {useDarkStyle ? (
            <Box
              component="span"
              sx={{
                fontFamily: contenidoTokens.fonts.display,
                fontStyle: 'normal',
                fontWeight: 400,
                textTransform: 'uppercase',
                color: brandColors.secondary,
              }}
            >
              {acento}
            </Box>
          ) : (
            <Box
              component="em"
              sx={{
                fontFamily: contenidoTokens.fonts.accent,
                fontStyle: 'italic',
                fontWeight: 700,
                textTransform: 'none',
                color: brandColors.primary,
                letterSpacing: '-0.01em',
              }}
            >
              {acento}
            </Box>
          )}
        </>
      ) : null}
      {children}
    </Typography>
  );
});

Titular.displayName = 'Titular';

export default Titular;
