'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useTheme, type SxProps, type Theme } from '@mui/material/styles';
import { brandColors, contenidoColors, contenidoTokens } from '@/theme/tokens';

export interface ChatEjemploProps {
  encabezado: string;
  mensajeCliente: string;
  respuestaIA: string;
  insignia?: string;
  sx?: SxProps<Theme>;
}

/**
 * Tarjeta compacta de conversación automatizada con borde cian.
 */
export default function ChatEjemplo({
  encabezado,
  mensajeCliente,
  respuestaIA,
  insignia,
  sx,
}: ChatEjemploProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box
      sx={[
        {
          bgcolor: isDark
            ? contenidoColors.oscuro
            : contenidoTokens.derived.superficieClara,
          border: `2px solid ${brandColors.secondary}`,
          borderRadius: `${contenidoTokens.radii.chat}px`,
          p: 1.75,
          boxShadow: 'none',
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      <Typography
        component="p"
        sx={{
          fontFamily: contenidoTokens.fonts.mono,
          fontSize: '0.6875rem',
          fontWeight: 600,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: isDark
            ? contenidoTokens.derived.textoSecundarioOscuro
            : contenidoColors.grisTexto,
          mb: 1.25,
        }}
      >
        {encabezado}
      </Typography>

      <Box
        sx={{
          bgcolor: isDark
            ? contenidoTokens.derived.burbujaClienteOscura
            : contenidoTokens.derived.burbujaClienteClara,
          color: isDark ? brandColors.white : contenidoColors.tinta,
          borderRadius: `${contenidoTokens.radii.burbuja}px`,
          px: 1.5,
          py: 1,
          fontSize: '0.875rem',
          lineHeight: 1.4,
          width: '82%',
        }}
      >
        {mensajeCliente}
      </Box>

      <Box
        sx={{
          bgcolor: brandColors.primary,
          color: contenidoTokens.derived.superficieClara,
          borderRadius: `${contenidoTokens.radii.burbuja}px`,
          px: 1.5,
          py: 1,
          fontSize: '0.875rem',
          lineHeight: 1.4,
          width: '86%',
          mt: 1,
          ml: 'auto',
        }}
      >
        {respuestaIA}
        {insignia ? (
          <Box
            component="span"
            sx={{
              display: 'block',
              color: brandColors.secondary,
              fontWeight: 700,
              fontSize: '0.6875rem',
              mt: 0.25,
            }}
          >
            {insignia}
          </Box>
        ) : null}
      </Box>
    </Box>
  );
}
