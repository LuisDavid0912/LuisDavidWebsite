'use client';

import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useTheme, type SxProps, type Theme } from '@mui/material/styles';
import { contenidoColors, contenidoTokens } from '@/theme/tokens';
import Etiqueta from './Etiqueta';

export interface BloqueOscuroProps {
  etiqueta?: string;
  texto?: string;
  children?: ReactNode;
  sx?: SxProps<Theme>;
}

/**
 * Bloque de remate oscuro (tinta) con etiqueta cian y texto blanco.
 */
export default function BloqueOscuro({
  etiqueta,
  texto,
  children,
  sx,
}: BloqueOscuroProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box
      sx={[
        {
          bgcolor: isDark ? contenidoColors.oscuro : contenidoColors.tinta,
          border: isDark
            ? `1px solid ${contenidoTokens.derived.bordeOscuroSutil}`
            : 'none',
          color: contenidoTokens.derived.superficieClara,
          borderRadius: `${contenidoTokens.radii.bloqueOscuro}px`,
          p: { xs: 2.5, md: '24px 26px' },
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {etiqueta ? <Etiqueta texto={etiqueta} oscuro sx={{ mb: 1 }} /> : null}
      {texto ? (
        <Typography
          sx={{
            fontSize: { xs: '1rem', md: '1.125rem' },
            lineHeight: 1.55,
            color: 'inherit',
          }}
        >
          {texto}
        </Typography>
      ) : null}
      {children}
    </Box>
  );
}
