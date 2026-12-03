'use client';

import Typography from '@mui/material/Typography';
import { useTheme, type SxProps, type Theme } from '@mui/material/styles';
import { brandColors, contenidoTokens } from '@/theme/tokens';

export interface EtiquetaProps {
  texto: string;
  oscuro?: boolean;
  tamano?: 'normal' | 'chica';
  component?: 'p' | 'span' | 'div';
  sx?: SxProps<Theme>;
}

/**
 * Etiqueta de sección en fuente monoespaciada (JetBrains Mono 600, mayúsculas).
 */
export default function Etiqueta({
  texto,
  oscuro = false,
  tamano = 'normal',
  component = 'p',
  sx,
}: EtiquetaProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Typography
      component={component}
      sx={[
        {
          fontFamily: contenidoTokens.fonts.mono,
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing:
            tamano === 'chica' ? '0.16em' : { xs: '0.13em', md: '0.16em' },
          fontSize:
            tamano === 'chica'
              ? '0.6875rem'
              : { xs: '0.6875rem', md: '0.8125rem' },
          lineHeight: 1.3,
          color: oscuro || isDark ? brandColors.secondary : brandColors.primary,
          m: 0,
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {texto}
    </Typography>
  );
}
