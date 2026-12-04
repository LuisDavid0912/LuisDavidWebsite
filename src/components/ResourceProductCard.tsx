'use client';

import NextLink from 'next/link';
import { Box, Button, Stack, Typography } from '@mui/material';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import { darken, useTheme } from '@mui/material/styles';
import { Etiqueta, Pildora, TarjetaContenido } from '@/components/contenido';
import { siteContent, type ResourceProductItem } from '@/content/site';
import { formatGuidePrice } from '@/lib/guidePayments';
import { brandColors, contenidoColors, contenidoTokens } from '@/theme/tokens';

export interface ResourceProductCardProps {
  product: ResourceProductItem;
}

export default function ResourceProductCard({
  product,
}: ResourceProductCardProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const secondaryTextColor = isDark
    ? contenidoTokens.derived.textoSecundarioOscuro
    : contenidoColors.grisTexto;
  const dividerColor = isDark
    ? contenidoTokens.derived.bordeOscuroSutil
    : contenidoColors.borde;
  const accentColor = isDark ? brandColors.secondary : brandColors.primary;
  const primaryTextColor = isDark ? brandColors.white : contenidoColors.tinta;

  const isSessionProduct = product.statusSync === 'sesion';
  const sessionOverride = isSessionProduct
    ? siteContent.resources.hub.sessionStatusOverrides[siteContent.sesion.estado]
    : null;

  const resolvedStatusPill = sessionOverride
    ? sessionOverride.statusPill
    : product.statusPill;
  const resolvedStatusVariant = sessionOverride
    ? sessionOverride.statusVariant
    : product.statusVariant;
  const resolvedCtaLabel = sessionOverride
    ? sessionOverride.ctaLabel
    : product.ctaLabel;

  const resolvedPrice = isSessionProduct
    ? formatGuidePrice(siteContent.sesion.precio, siteContent.sesion.moneda)
    : product.id === 'guia-posts-ia'
      ? formatGuidePrice(siteContent.guia.precio, siteContent.guia.moneda)
      : product.priceLabel;

  return (
    <TarjetaContenido
      variante="normal"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        p: { xs: 2.25, md: 3 },
        transition: 'border-color 0.2s ease',
        '&:hover': {
          borderColor: accentColor,
        },
      }}
    >
      <Box
        sx={{
          aspectRatio: '16 / 10',
          borderRadius: `${contenidoTokens.radii.burbuja}px`,
          overflow: 'hidden',
          bgcolor: isDark ? contenidoColors.tinta : brandColors.white,
          p: product.imageFit === 'contain' ? { xs: 1.5, md: 2 } : 0,
        }}
      >
        <Box
          component="img"
          src={product.image}
          alt={product.imageAlt}
          sx={{
            width: '100%',
            height: '100%',
            display: 'block',
            objectFit: product.imageFit,
            objectPosition: product.imageFit === 'cover' ? '50% 18%' : 'center',
          }}
        />
      </Box>

      <Stack
        direction="row"
        spacing={1.25}
        alignItems="center"
        justifyContent="space-between"
        flexWrap="wrap"
        useFlexGap
        sx={{ mt: 2.25 }}
      >
        <Etiqueta texto={product.eyebrow} tamano="chica" />
        <Pildora texto={resolvedStatusPill} variante={resolvedStatusVariant} />
      </Stack>

      <Typography
        component="h3"
        sx={{
          mt: 1.5,
          fontSize: { xs: '1.25rem', md: '1.5rem' },
          fontWeight: 800,
          lineHeight: 1.2,
          color: primaryTextColor,
        }}
      >
        {product.title}
      </Typography>

      <Typography
        sx={{
          mt: 1.25,
          fontSize: { xs: '0.9375rem', md: '1rem' },
          lineHeight: 1.55,
          color: secondaryTextColor,
        }}
      >
        {product.description}
      </Typography>

      <Stack spacing={1} sx={{ mt: 2, mb: 2.5 }}>
        {product.highlights.map((highlight) => (
          <Stack
            key={highlight}
            direction="row"
            spacing={1}
            alignItems="flex-start"
          >
            <CheckCircleOutlineRoundedIcon
              fontSize="small"
              aria-hidden="true"
              sx={{ color: accentColor, mt: 0.2, flexShrink: 0 }}
            />
            <Typography
              sx={{
                fontSize: { xs: '0.875rem', md: '0.9375rem' },
                lineHeight: 1.45,
                color: primaryTextColor,
              }}
            >
              {highlight}
            </Typography>
          </Stack>
        ))}
      </Stack>

      <Box
        sx={{
          mt: 'auto',
          pt: 2.5,
          borderTop: `1px solid ${dividerColor}`,
        }}
      >
        <Stack
          direction="row"
          spacing={1.5}
          alignItems="center"
          justifyContent="space-between"
          flexWrap="wrap"
          useFlexGap
        >
          <Typography
            component="p"
            sx={{
              fontFamily: contenidoTokens.fonts.display,
              fontSize: { xs: '1.75rem', md: '2rem' },
              lineHeight: 1.05,
              letterSpacing: '0.01em',
              color: accentColor,
            }}
          >
            {resolvedPrice}
          </Typography>
          <Pildora texto={product.formatPill} variante="gris" />
        </Stack>

        <Button
          component={NextLink}
          href={product.href}
          fullWidth
          sx={{
            mt: 2,
            bgcolor: brandColors.primary,
            color: contenidoTokens.derived.superficieClara,
            fontWeight: 800,
            fontSize: { xs: '0.96875rem', md: '1rem' },
            px: 3,
            py: { xs: 1.35, md: 1.5 },
            borderRadius: `${contenidoTokens.radii.boton}px`,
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
          {resolvedCtaLabel}
          <Box
            component="span"
            aria-hidden="true"
            sx={{ color: brandColors.secondary, ml: 1, fontWeight: 800 }}
          >
            →
          </Box>
        </Button>
      </Box>
    </TarjetaContenido>
  );
}
