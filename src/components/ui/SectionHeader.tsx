'use client';

import React from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

export interface SectionHeaderProps {
  title: string;
  /** Ayuda breve de una línea. */
  subtitle?: string;
  /** Etiqueta corta opcional arriba del título en la fuente monoespaciada del tema. */
  meta?: string;
  /** Acción o indicador a la derecha (se apila en celular). */
  action?: React.ReactNode;
  headingComponent?: 'h2' | 'h3';
  /**
   * Escala opcional para superficies que usan el tema base de la plataforma.
   * Sin `size`, conserva exactamente `variant="h2"` del tema activo.
   */
  size?: 'page' | 'card';
}

const TITLE_SIZE_SX = {
  page: {
    fontSize: { xs: '1.25rem', md: '1.5rem' },
    fontWeight: 700,
    lineHeight: 1.25,
    overflowWrap: 'anywhere',
  },
  card: {
    fontSize: { xs: '1rem', md: '1.125rem' },
    fontWeight: 700,
    lineHeight: 1.3,
    overflowWrap: 'anywhere',
  },
} as const;

/**
 * Encabezado de sección: título, una línea opcional y acción opcional.
 */
export default function SectionHeader({
  title,
  subtitle,
  meta,
  action,
  headingComponent = 'h2',
  size,
}: SectionHeaderProps) {
  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      spacing={1.5}
      sx={{
        alignItems: { xs: 'stretch', sm: 'center' },
        justifyContent: 'space-between',
      }}
    >
      <Box sx={{ minWidth: 0 }}>
        {meta && (
          <Typography variant="overline" color="text.secondary" component="p">
            {meta}
          </Typography>
        )}
        <Typography
          variant="h2"
          component={headingComponent}
          sx={size ? TITLE_SIZE_SX[size] : undefined}
        >
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 640 }}>
            {subtitle}
          </Typography>
        )}
      </Box>

      {action && <Box sx={{ flexShrink: 0 }}>{action}</Box>}
    </Stack>
  );
}
