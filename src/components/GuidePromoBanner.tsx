'use client';

import NextLink from 'next/link';
import { Box, Button, Stack, Typography } from '@mui/material';
import { darken, useTheme } from '@mui/material/styles';
import {
  Etiqueta,
  Pildora,
  TarjetaContenido,
} from '@/components/contenido';
import { siteContent } from '@/content/site';
import { formatGuidePrice } from '@/lib/guidePayments';
import { brandColors, contenidoColors, contenidoTokens } from '@/theme/tokens';

export default function GuidePromoBanner() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { guia } = siteContent;

  if (!guia.visible) {
    return null;
  }

  const secondaryTextColor = isDark
    ? contenidoTokens.derived.textoSecundarioOscuro
    : contenidoColors.grisTexto;
  const accentColor = isDark ? brandColors.secondary : brandColors.primary;

  return (
    <TarjetaContenido
      variante="destacada"
      sx={{
        p: { xs: 2.5, sm: 3.25, md: 3.5 },
      }}
    >
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={{ xs: 2.5, md: 4 }}
        alignItems={{ xs: 'stretch', md: 'center' }}
        justifyContent="space-between"
      >
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={{ xs: 2, sm: 3 }}
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          sx={{ flex: 1, minWidth: 0 }}
        >
          <Box
            component="img"
            src={guia.coverImage}
            alt={guia.coverAlt}
            sx={{
              display: { xs: 'none', sm: 'block' },
              width: { sm: 112, md: 132 },
              height: 'auto',
              flexShrink: 0,
            }}
          />

          <Box sx={{ maxWidth: 620, minWidth: 0 }}>
            <Stack
              direction="row"
              spacing={1.25}
              alignItems="center"
              flexWrap="wrap"
              useFlexGap
              sx={{ mb: 1.25 }}
            >
              <Etiqueta texto={guia.resourcesBanner.eyebrow} tamano="chica" />
              <Pildora
                texto={formatGuidePrice(guia.precio, guia.moneda)}
                variante="azul"
              />
            </Stack>

            <Typography
              component="h2"
              sx={{
                fontSize: { xs: '1.25rem', sm: '1.5rem', md: '1.6875rem' },
                fontWeight: 800,
                lineHeight: 1.2,
                color: isDark ? brandColors.white : contenidoColors.tinta,
                mb: 0.75,
              }}
            >
              {guia.resourcesBanner.title}
            </Typography>

            <Typography
              sx={{
                color: secondaryTextColor,
                fontSize: { xs: '0.9375rem', md: '1rem' },
                lineHeight: 1.55,
              }}
            >
              {guia.resourcesBanner.description}
            </Typography>
          </Box>
        </Stack>

        <Box sx={{ flexShrink: 0 }}>
          <Button
            component={NextLink}
            href={guia.resourcesBanner.href}
            sx={{
              bgcolor: brandColors.primary,
              color: contenidoTokens.derived.superficieClara,
              fontWeight: 800,
              fontSize: { xs: '0.96875rem', md: '1rem' },
              px: 3,
              py: { xs: 1.35, md: 1.5 },
              borderRadius: `${contenidoTokens.radii.boton}px`,
              width: { xs: '100%', md: 'auto' },
              boxShadow: 'none',
              textTransform: 'none',
              justifyContent: 'center',
              '&:hover': {
                bgcolor: darken(brandColors.primary, 0.15),
                boxShadow: 'none',
              },
              '&:focus-visible': {
                outline: `2px solid ${accentColor}`,
                outlineOffset: 2,
              },
            }}
          >
            {guia.resourcesBanner.ctaLabel}
            <Box
              component="span"
              aria-hidden="true"
              sx={{ color: brandColors.secondary, ml: 1, fontWeight: 800 }}
            >
              →
            </Box>
          </Button>
        </Box>
      </Stack>
    </TarjetaContenido>
  );
}
