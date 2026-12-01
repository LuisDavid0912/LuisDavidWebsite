'use client';

import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { useTheme, type SxProps, type Theme } from '@mui/material/styles';
import { brandColors, contenidoColors, contenidoTokens } from '@/theme/tokens';
import TarjetaContenido from './TarjetaContenido';

export interface ComparaLado {
  etiqueta: string;
  texto: string;
}

export interface ComparaManoIAProps {
  manual: ComparaLado;
  conIA: ComparaLado;
  sx?: SxProps<Theme>;
}

/**
 * Comparativa de dos columnas: proceso manual (tarjeta normal con etiqueta gris) vs con IA (tarjeta destacada azul).
 */
export default function ComparaManoIA({
  manual,
  conIA,
  sx,
}: ComparaManoIAProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Grid container spacing={2} sx={sx}>
      <Grid item xs={12} md={6}>
        <TarjetaContenido variante="normal" sx={{ height: '100%' }}>
          <Typography
            component="p"
            sx={{
              fontWeight: 800,
              fontSize: '0.875rem',
              mb: 0.75,
              color: isDark
                ? contenidoTokens.derived.textoSecundarioOscuro
                : contenidoColors.grisTexto,
            }}
          >
            {manual.etiqueta}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: isDark ? brandColors.white : contenidoColors.tinta,
              lineHeight: 1.5,
            }}
          >
            {manual.texto}
          </Typography>
        </TarjetaContenido>
      </Grid>

      <Grid item xs={12} md={6}>
        <TarjetaContenido variante="destacada" sx={{ height: '100%' }}>
          <Typography
            component="p"
            sx={{
              fontWeight: 800,
              fontSize: '0.875rem',
              mb: 0.75,
              color: isDark ? brandColors.secondary : brandColors.primary,
            }}
          >
            {conIA.etiqueta}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: isDark ? brandColors.white : contenidoColors.tinta,
              lineHeight: 1.5,
            }}
          >
            {conIA.texto}
          </Typography>
        </TarjetaContenido>
      </Grid>
    </Grid>
  );
}
