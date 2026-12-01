'use client';

import type { ElementType, ReactNode } from 'react';
import Box from '@mui/material/Box';
import { useTheme, type SxProps, type Theme } from '@mui/material/styles';
import { brandColors, contenidoColors, contenidoTokens } from '@/theme/tokens';

export interface FondoCuadriculaProps {
  children: ReactNode;
  component?: ElementType;
  sx?: SxProps<Theme>;
}

/**
 * Contenedor con cuadrícula sutil de líneas de 1.5 px cada 64 px.
 */
export default function FondoCuadricula({
  children,
  component = 'div',
  sx,
}: FondoCuadriculaProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const lineColor = isDark
    ? contenidoTokens.derived.rejillaOscura
    : contenidoColors.rejilla;
  const lineWidth = `${contenidoTokens.grid.lineWidth}px`;
  const gridSize = `${contenidoTokens.grid.size}px`;

  return (
    <Box
      component={component}
      sx={[
        {
          bgcolor: isDark ? contenidoColors.tinta : brandColors.white,
          backgroundImage: `linear-gradient(${lineColor} ${lineWidth}, transparent ${lineWidth}), linear-gradient(90deg, ${lineColor} ${lineWidth}, transparent ${lineWidth})`,
          backgroundSize: `${gridSize} ${gridSize}`,
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {children}
    </Box>
  );
}
