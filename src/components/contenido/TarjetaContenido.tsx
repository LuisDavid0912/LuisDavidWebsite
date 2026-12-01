'use client';

import type { ElementType, ReactNode } from 'react';
import Box from '@mui/material/Box';
import { useTheme, type SxProps, type Theme } from '@mui/material/styles';
import { brandColors, contenidoColors, contenidoTokens } from '@/theme/tokens';

export type TarjetaContenidoVariante = 'normal' | 'destacada' | 'alerta' | 'consejo';

export interface TarjetaContenidoProps {
  variante?: TarjetaContenidoVariante;
  children: ReactNode;
  component?: ElementType;
  sx?: SxProps<Theme>;
}

/**
 * Tarjeta base del estilo de contenido: radio de 20 px, sin sombra.
 */
export default function TarjetaContenido({
  variante = 'normal',
  children,
  component = 'div',
  sx,
}: TarjetaContenidoProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const variantStyles = {
    normal: isDark
      ? {
          bgcolor: contenidoColors.oscuro,
          border: `1px solid ${contenidoTokens.derived.bordeOscuroSutil}`,
        }
      : {
          bgcolor: contenidoTokens.derived.superficieClara,
          border: `1px solid ${contenidoColors.borde}`,
        },
    destacada: isDark
      ? {
          bgcolor: contenidoColors.oscuro,
          border: `2px solid ${brandColors.secondary}`,
        }
      : {
          bgcolor: contenidoTokens.derived.superficieClara,
          border: `2px solid ${brandColors.primary}`,
        },
    alerta: {
      bgcolor: isDark
        ? contenidoColors.oscuro
        : contenidoTokens.derived.superficieClara,
      border: `2px solid ${contenidoColors.rojoAlerta}`,
    },
    consejo: isDark
      ? {
          bgcolor: contenidoColors.azulNoche,
          border: `1px solid ${brandColors.primary}`,
        }
      : {
          bgcolor: contenidoColors.consejo,
          border: `1px solid ${contenidoColors.consejo}`,
        },
  } as const;

  return (
    <Box
      component={component}
      sx={[
        {
          borderRadius: `${contenidoTokens.radii.tarjeta}px`,
          boxShadow: 'none',
          p: { xs: 2, md: '20px 22px' },
          color: isDark ? brandColors.white : contenidoColors.tinta,
          ...variantStyles[variante],
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {children}
    </Box>
  );
}
