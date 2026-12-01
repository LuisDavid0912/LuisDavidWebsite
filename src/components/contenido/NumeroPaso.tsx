'use client';

import Box from '@mui/material/Box';
import { useTheme, type SxProps, type Theme } from '@mui/material/styles';
import { brandColors, contenidoColors, contenidoTokens } from '@/theme/tokens';

export type NumeroPasoVariante = 'azul' | 'tinta';

export interface NumeroPasoProps {
  numero: string | number;
  variante?: NumeroPasoVariante;
  sx?: SxProps<Theme>;
}

/**
 * Cuadro numerado de paso en Anton blanco (72 px en escritorio, 56 px en celular).
 */
export default function NumeroPaso({
  numero,
  variante = 'azul',
  sx,
}: NumeroPasoProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const variantStyles =
    variante === 'azul'
      ? {
          bgcolor: brandColors.primary,
          border: 'none',
        }
      : isDark
        ? {
            bgcolor: contenidoColors.oscuro,
            border: `1px solid ${contenidoTokens.derived.bordeOscuroSutil}`,
          }
        : {
            bgcolor: contenidoColors.tinta,
            border: 'none',
          };

  return (
    <Box
      aria-hidden="true"
      sx={[
        {
          width: { xs: 56, md: 72 },
          height: { xs: 56, md: 72 },
          borderRadius: `${contenidoTokens.radii.paso}px`,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          fontFamily: contenidoTokens.fonts.display,
          fontWeight: 400,
          fontSize: { xs: '1.875rem', md: '2.5rem' },
          lineHeight: 1,
          color: contenidoTokens.derived.superficieClara,
          ...variantStyles,
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {numero}
    </Box>
  );
}
