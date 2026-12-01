'use client';

import Box from '@mui/material/Box';
import { useTheme, type SxProps, type Theme } from '@mui/material/styles';
import { brandColors, contenidoColors, contenidoTokens } from '@/theme/tokens';

export type PildoraVariante = 'azul' | 'gris' | 'negra';

export interface PildoraProps {
  texto: string;
  variante?: PildoraVariante;
  sx?: SxProps<Theme>;
}

/**
 * Cápsula informativa en JetBrains Mono mayúsculas.
 */
export default function Pildora({
  texto,
  variante = 'azul',
  sx,
}: PildoraProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const variantStyles = {
    azul: {
      bgcolor: brandColors.primary,
      color: contenidoTokens.derived.superficieClara,
    },
    gris: isDark
      ? {
          bgcolor: contenidoTokens.derived.pildoraGrisOscura,
          color: brandColors.white,
        }
      : {
          bgcolor: contenidoTokens.derived.pildoraGris,
          color: contenidoColors.tinta,
        },
    negra: isDark
      ? {
          bgcolor: brandColors.secondary,
          color: contenidoColors.tinta,
        }
      : {
          bgcolor: contenidoColors.tinta,
          color: contenidoTokens.derived.superficieClara,
        },
  } as const;

  return (
    <Box
      component="span"
      sx={[
        {
          display: 'inline-flex',
          alignItems: 'center',
          fontFamily: contenidoTokens.fonts.mono,
          fontWeight: 600,
          fontSize: '0.75rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          borderRadius: `${contenidoTokens.radii.pildora}px`,
          px: 1.5,
          py: 0.75,
          lineHeight: 1.2,
          whiteSpace: 'nowrap',
          ...variantStyles[variante],
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {texto}
    </Box>
  );
}
