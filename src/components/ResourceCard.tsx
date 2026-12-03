'use client';

import Link from 'next/link';
import { Box, Typography, useTheme } from '@mui/material';
import { Etiqueta, Pildora, TarjetaContenido } from '@/components/contenido';
import { siteContent } from '@/content/site';
import { brandColors, contenidoColors, contenidoTokens } from '@/theme/tokens';

interface ResourceCardProps {
  slug: string;
  title: string;
  description: string;
  type: string;
  tags: string[];
}

export default function ResourceCard({
  slug,
  title,
  description,
  type,
  tags,
}: ResourceCardProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const eyebrow = tags[0] ?? type;
  const formatLabel = type === 'video' ? 'Video · gratis' : 'PDF · gratis';
  const ctaLabel = siteContent.resources.form.viewButtonLabel;
  const accentColor = isDark ? brandColors.secondary : brandColors.primary;
  const secondaryTextColor = isDark
    ? contenidoTokens.derived.textoSecundarioOscuro
    : contenidoColors.grisTexto;
  const dividerColor = isDark
    ? contenidoTokens.derived.bordeOscuroSutil
    : contenidoColors.borde;

  return (
    <Box
      component={Link}
      href={`/resources/${slug}/`}
      aria-label={title}
      sx={{
        display: 'block',
        height: '100%',
        textDecoration: 'none',
        color: 'inherit',
        borderRadius: `${contenidoTokens.radii.tarjeta}px`,
        '&:focus-visible': {
          outline: `2px solid ${accentColor}`,
          outlineOffset: 2,
        },
      }}
    >
      <TarjetaContenido
        sx={{
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          minHeight: { xs: 240, md: 280 },
          p: { xs: 2.25, md: 3 },
          transition: 'border-color 0.2s ease',
          '&:hover': {
            borderColor: accentColor,
          },
        }}
      >
        <Etiqueta texto={eyebrow} tamano="chica" />

        <Typography
          component="h3"
          sx={{
            mt: 1.5,
            fontSize: { xs: '1.125rem', md: '1.25rem' },
            fontWeight: 800,
            lineHeight: 1.25,
            color: isDark ? brandColors.white : contenidoColors.tinta,
          }}
        >
          {title}
        </Typography>

        <Typography
          sx={{
            mt: 1.25,
            fontSize: { xs: '0.875rem', md: '0.9375rem' },
            lineHeight: 1.5,
            color: secondaryTextColor,
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {description}
        </Typography>

        <Box
          sx={{
            mt: 'auto',
            pt: 2,
            borderTop: `1px solid ${dividerColor}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 1.5,
            flexWrap: 'wrap',
          }}
        >
          <Pildora texto={formatLabel} variante="gris" />

          <Box
            component="span"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.75,
              fontWeight: 700,
              fontSize: '0.875rem',
              color: accentColor,
            }}
          >
            {ctaLabel} →
          </Box>
        </Box>
      </TarjetaContenido>
    </Box>
  );
}
