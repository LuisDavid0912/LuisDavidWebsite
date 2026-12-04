'use client';

import NextLink from 'next/link';
import {
  Box,
  Button,
  Container,
  Fade,
  Link as MuiLink,
  Stack,
  Typography,
} from '@mui/material';
import { alpha, darken, useTheme } from '@mui/material/styles';
import {
  BloqueOscuro,
  Etiqueta,
  FondoCuadricula,
  Pildora,
  Resaltado,
  Titular,
} from '@/components/contenido';
import { siteContent } from '@/content/site';
import { brandColors, contenidoColors, contenidoTokens } from '@/theme/tokens';

export default function TalentoPage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { hero, skoolCard, benefits, programs, closing } = siteContent.talento;
  const skoolUrl = siteContent.social.skool;
  const hasBannerImage = Boolean(
    skoolCard.bannerImage && skoolCard.bannerImage.trim()
  );
  const primaryTextColor = isDark ? brandColors.white : contenidoColors.tinta;
  const secondaryTextColor = isDark
    ? contenidoTokens.derived.textoSecundarioOscuro
    : contenidoColors.grisTexto;
  const accentColor = isDark ? brandColors.secondary : brandColors.primary;
  const dividerColor = isDark
    ? contenidoTokens.derived.bordeOscuroSutil
    : contenidoColors.borde;
  const isExternalPrimary = hero.ctaPrimary.href.startsWith('http');
  const isExternalSecondary = hero.ctaSecondary.href.startsWith('http');
  const isExternalClosingPrimary = closing.primaryCta.href.startsWith('http');
  const isExternalClosingSecondary =
    closing.secondaryLink.href.startsWith('http');

  return (
    <Box
      sx={{
        bgcolor: isDark ? contenidoColors.tinta : brandColors.white,
        color: isDark ? brandColors.white : contenidoColors.tinta,
        overflowX: 'clip',
      }}
    >
      {/* 1. HERO + BANNER HORIZONTAL DE SKOOL */}
      <FondoCuadricula
        component="section"
        sx={{
          pt: { xs: 2, sm: 4, md: 5 },
          pb: { xs: 4, sm: 6, md: 9 },
          overflowX: 'clip',
        }}
      >
        <Container maxWidth="lg">
          <Fade in timeout={250}>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: {
                  xs: '1fr',
                  md: '1.05fr 0.95fr',
                  lg: '1fr 1fr',
                },
                gap: { xs: 3.5, md: 4, lg: 6 },
                alignItems: 'center',
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <Etiqueta texto={hero.eyebrow} />

                <Titular
                  texto={hero.titleBefore}
                  nivel="hero"
                  component="h1"
                  sx={{
                    mt: { xs: 1.5, md: 2 },
                    fontSize: 'clamp(2.25rem, 4.6vw, 4.75rem)',
                  }}
                >
                  {' '}
                  <Resaltado texto={hero.titleHighlight} conPunto />
                </Titular>

                <Typography
                  sx={{
                    fontSize: { xs: '0.96875rem', md: '1.25rem' },
                    lineHeight: { xs: 1.48, md: 1.5 },
                    color: secondaryTextColor,
                    mt: { xs: 1.5, md: 2.25 },
                    maxWidth: 620,
                  }}
                >
                  {hero.lead}
                </Typography>

                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={{ xs: 1.25, sm: 2.75 }}
                  alignItems={{ xs: 'stretch', sm: 'center' }}
                  sx={{ mt: { xs: 2.25, md: 3.5 } }}
                >
                  <Button
                    component={isExternalPrimary ? 'a' : NextLink}
                    href={hero.ctaPrimary.href}
                    target={isExternalPrimary ? '_blank' : undefined}
                    rel={isExternalPrimary ? 'noopener noreferrer' : undefined}
                    data-testid="talento-primary-cta"
                    sx={{
                      bgcolor: brandColors.primary,
                      color: contenidoTokens.derived.superficieClara,
                      fontWeight: 800,
                      fontSize: { xs: '1rem', md: '1.0625rem' },
                      px: 3.25,
                      py: { xs: 1.4, md: 1.75 },
                      borderRadius: `${contenidoTokens.radii.boton}px`,
                      boxShadow: 'none',
                      textTransform: 'none',
                      justifyContent: 'center',
                      '&:hover': {
                        bgcolor: darken(brandColors.primary, 0.15),
                        boxShadow: 'none',
                      },
                      '&.Mui-focusVisible, &:focus-visible': {
                        outline: '2px solid',
                        outlineColor: brandColors.secondary,
                        outlineOffset: 2,
                      },
                    }}
                  >
                    {hero.ctaPrimary.label}
                    <Box
                      component="span"
                      aria-hidden="true"
                      sx={{
                        color: brandColors.secondary,
                        ml: 1,
                        fontWeight: 800,
                      }}
                    >
                      →
                    </Box>
                  </Button>

                  <MuiLink
                    component={isExternalSecondary ? 'a' : NextLink}
                    href={hero.ctaSecondary.href}
                    target={isExternalSecondary ? '_blank' : undefined}
                    rel={isExternalSecondary ? 'noopener noreferrer' : undefined}
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      minHeight: { xs: 44, sm: 'auto' },
                      fontWeight: 700,
                      fontSize: '1rem',
                      color: accentColor,
                      py: 0.5,
                      '&.Mui-focusVisible, &:focus-visible': {
                        outline: '2px solid',
                        outlineColor: accentColor,
                        outlineOffset: 3,
                        borderRadius: '4px',
                      },
                    }}
                  >
                    {hero.ctaSecondary.label}
                  </MuiLink>
                </Stack>
              </Box>

              <Box
                sx={{
                  minWidth: 0,
                  width: '100%',
                  maxWidth: { xs: '100%', sm: 640, md: '100%' },
                  mx: 'auto',
                }}
              >
                <Box
                  component="a"
                  href={skoolUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={skoolCard.ctaLabel}
                  sx={{
                    display: 'block',
                    textDecoration: 'none',
                    borderRadius: `${contenidoTokens.radii.bloqueOscuro}px`,
                    overflow: 'hidden',
                    bgcolor: isDark
                      ? contenidoColors.azulNoche
                      : contenidoColors.tinta,
                    border: isDark
                      ? `2px solid ${brandColors.primary}`
                      : `1px solid ${contenidoColors.tinta}`,
                    '&:hover': {
                      borderColor: brandColors.secondary,
                    },
                    '&.Mui-focusVisible, &:focus-visible': {
                      outline: '2px solid',
                      outlineColor: brandColors.secondary,
                      outlineOffset: 3,
                    },
                  }}
                >
                  {hasBannerImage ? (
                    <Box
                      component="img"
                      src={skoolCard.bannerImage}
                      alt={skoolCard.bannerAlt}
                      sx={{
                        width: '100%',
                        aspectRatio: '16 / 9',
                        height: 'auto',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                  ) : (
                    <Box
                      sx={{
                        width: '100%',
                        aspectRatio: '16 / 9',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textAlign: 'center',
                        px: { xs: 2.5, sm: 4 },
                        py: 3,
                        bgcolor: isDark
                          ? contenidoColors.azulNoche
                          : contenidoColors.tinta,
                        backgroundImage: `radial-gradient(${alpha(brandColors.white, 0.12)} 1px, transparent 1px)`,
                        backgroundSize: '20px 20px',
                      }}
                    >
                      <Box
                        sx={{
                          width: { xs: 48, sm: 56 },
                          height: { xs: 48, sm: 56 },
                          borderRadius: '14px',
                          bgcolor: brandColors.primary,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mb: 1.75,
                        }}
                      >
                        <Box
                          component="img"
                          src={skoolCard.logo}
                          alt={skoolCard.logoAlt}
                          sx={{
                            width: { xs: 26, sm: 30 },
                            height: { xs: 26, sm: 30 },
                            objectFit: 'contain',
                            filter: 'brightness(0) invert(1)',
                            display: 'block',
                          }}
                        />
                      </Box>
                      <Typography
                        component="span"
                        sx={{
                          fontSize: { xs: '1.0625rem', sm: '1.25rem' },
                          fontWeight: 800,
                          lineHeight: 1.25,
                          color: contenidoTokens.derived.superficieClara,
                        }}
                      >
                        {skoolCard.title}
                      </Typography>
                      <Typography
                        component="span"
                        sx={{
                          fontFamily: contenidoTokens.fonts.mono,
                          fontSize: '0.75rem',
                          letterSpacing: '0.12em',
                          textTransform: 'uppercase',
                          color: brandColors.secondary,
                          mt: 1,
                        }}
                      >
                        {skoolCard.bannerPlaceholderLabel}
                      </Typography>
                    </Box>
                  )}

                  <Box
                    sx={{
                      px: { xs: 2, sm: 2.5 },
                      py: 1.5,
                      borderTop: `1px solid ${contenidoTokens.derived.bordeOscuroSutil}`,
                      bgcolor: contenidoColors.tinta,
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 1.25,
                    }}
                  >
                    <Stack
                      direction="row"
                      spacing={1.25}
                      alignItems="center"
                      sx={{ minWidth: 0 }}
                    >
                      <Box
                        component="span"
                        sx={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          fontFamily: contenidoTokens.fonts.mono,
                          fontWeight: 700,
                          fontSize: '0.6875rem',
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          borderRadius: `${contenidoTokens.radii.pildora}px`,
                          px: 1.25,
                          py: 0.45,
                          lineHeight: 1.2,
                          whiteSpace: 'nowrap',
                          bgcolor: brandColors.secondary,
                          color: contenidoColors.tinta,
                          flexShrink: 0,
                        }}
                      >
                        {skoolCard.badge}
                      </Box>
                      <Typography
                        component="span"
                        sx={{
                          fontFamily: contenidoTokens.fonts.mono,
                          fontSize: '0.75rem',
                          letterSpacing: '0.04em',
                          color: contenidoTokens.derived.textoSecundarioOscuro,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {skoolCard.urlLabel}
                      </Typography>
                    </Stack>

                    <Typography
                      component="span"
                      sx={{
                        color: brandColors.secondary,
                        fontWeight: 700,
                        fontSize: '0.875rem',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {skoolCard.ctaLabel} →
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Fade>
        </Container>
      </FondoCuadricula>

      {/* 2. QUÉ HAY EN SKOOL */}
      <Box
        component="section"
        id="beneficios"
        sx={{
          py: { xs: 4.5, md: 9 },
          borderTop: `1px solid ${dividerColor}`,
        }}
      >
        <Container maxWidth="lg">
          <Etiqueta texto={benefits.eyebrow} />
          <Titular
            texto={benefits.titleText}
            acento={benefits.titleAccent}
            sx={{ mt: { xs: 1.75, md: 2 }, maxWidth: 960 }}
          />

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
              columnGap: { xs: 0, md: 4, lg: 5 },
              rowGap: { xs: 0, md: 4 },
              mt: { xs: 3.5, md: 5 },
            }}
          >
            {benefits.items.map((benefit, index) => (
              <Box
                key={benefit.number}
                sx={{
                  borderTop: `1px solid ${dividerColor}`,
                  pt: { xs: 2.5, md: 3 },
                  pb: {
                    xs: index === benefits.items.length - 1 ? 0 : 2.5,
                    md: 0,
                  },
                  display: 'grid',
                  gridTemplateColumns: { xs: '52px 1fr', md: '1fr' },
                  columnGap: { xs: 2, md: 0 },
                  rowGap: { xs: 0, md: 1.5 },
                  alignItems: 'start',
                  minWidth: 0,
                }}
              >
                <Typography
                  component="span"
                  aria-hidden="true"
                  sx={{
                    fontFamily: contenidoTokens.fonts.display,
                    fontWeight: 400,
                    fontSize: { xs: '2.25rem', md: '3rem' },
                    lineHeight: 0.95,
                    color: accentColor,
                  }}
                >
                  {benefit.number}
                </Typography>
                <Box sx={{ minWidth: 0 }}>
                  <Typography
                    component="h3"
                    sx={{
                      fontSize: { xs: '1.125rem', md: '1.25rem' },
                      fontWeight: 800,
                      lineHeight: 1.25,
                      mb: 0.75,
                      color: primaryTextColor,
                    }}
                  >
                    {benefit.title}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: { xs: '0.9375rem', md: '0.96875rem' },
                      lineHeight: 1.6,
                      color: secondaryTextColor,
                    }}
                  >
                    {benefit.description}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>

          <BloqueOscuro
            sx={{
              mt: { xs: 4, md: 6 },
              bgcolor: isDark
                ? contenidoColors.azulNoche
                : contenidoColors.tinta,
              border: isDark ? `2px solid ${brandColors.primary}` : 'none',
              p: { xs: 2.75, md: 4 },
            }}
          >
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: '1fr auto' },
                gap: { xs: 2.5, md: 4 },
                alignItems: 'center',
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <Etiqueta texto={benefits.darkBlockLabel} oscuro />
                <Typography
                  sx={{
                    fontSize: { xs: '1rem', md: '1.125rem' },
                    lineHeight: 1.55,
                    color: contenidoTokens.derived.superficieClara,
                    maxWidth: 660,
                    mt: 1.25,
                  }}
                >
                  {benefits.darkBlockText}
                </Typography>
              </Box>

              <Button
                component="a"
                href={skoolUrl}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  bgcolor: brandColors.secondary,
                  color: contenidoColors.tinta,
                  fontWeight: 800,
                  fontSize: { xs: '0.96875rem', md: '1rem' },
                  px: 3,
                  py: { xs: 1.35, md: 1.5 },
                  borderRadius: `${contenidoTokens.radii.boton}px`,
                  boxShadow: 'none',
                  textTransform: 'none',
                  whiteSpace: 'nowrap',
                  width: { xs: '100%', sm: 'auto' },
                  '&:hover': {
                    bgcolor: darken(brandColors.secondary, 0.12),
                    boxShadow: 'none',
                  },
                  '&.Mui-focusVisible, &:focus-visible': {
                    outline: '2px solid',
                    outlineColor: contenidoTokens.derived.superficieClara,
                    outlineOffset: 2,
                  },
                }}
              >
                {benefits.ctaLabel}
                <Box
                  component="span"
                  aria-hidden="true"
                  sx={{ ml: 1, fontWeight: 800 }}
                >
                  →
                </Box>
              </Button>
            </Box>
          </BloqueOscuro>
        </Container>
      </Box>

      {/* 3. DENTRO DE LA COMUNIDAD (sección oscura completa) */}
      <Box
        component="section"
        id="programas"
        sx={{
          bgcolor: contenidoColors.tinta,
          color: contenidoTokens.derived.superficieClara,
          py: { xs: 4.5, md: 8.5 },
          borderTop: isDark
            ? `1px solid ${contenidoTokens.derived.bordeOscuroSutil}`
            : 'none',
          borderBottom: isDark
            ? `1px solid ${contenidoTokens.derived.bordeOscuroSutil}`
            : 'none',
        }}
      >
        <Container maxWidth="lg">
          <Etiqueta texto={programs.eyebrow} oscuro />
          <Titular
            texto={programs.titleText}
            acento={programs.titleAccent}
            variante="oscuro"
            sx={{ mt: { xs: 1.75, md: 2 } }}
          />
          <Typography
            sx={{
              color: contenidoTokens.derived.textoSecundarioOscuro,
              fontSize: { xs: '0.9375rem', md: '1.1875rem' },
              lineHeight: 1.5,
              maxWidth: 640,
              mt: 1.5,
            }}
          >
            {programs.subtitle}
          </Typography>

          <Stack
            spacing={{ xs: 1.5, md: 2 }}
            sx={{ mt: { xs: 2.25, md: 3.5 } }}
          >
            {programs.items.map((program) => (
              <Box
                key={program.title}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', md: '260px 1fr' },
                  gap: { xs: 0.75, md: 2.5 },
                  alignItems: 'center',
                }}
              >
                <Typography
                  component="h3"
                  sx={{
                    fontFamily: contenidoTokens.fonts.display,
                    fontWeight: 400,
                    fontSize: { xs: '1.1875rem', md: '1.625rem' },
                    color: brandColors.secondary,
                    textTransform: 'uppercase',
                    lineHeight: 1.18,
                    pt: '0.14em',
                  }}
                >
                  {program.title}
                </Typography>

                <Box
                  sx={{
                    bgcolor: contenidoColors.azulNoche,
                    border: `2px solid ${brandColors.primary}`,
                    borderRadius: `${contenidoTokens.radii.paso}px`,
                    px: { xs: 1.75, md: 2.5 },
                    py: { xs: 1.5, md: 2 },
                  }}
                >
                  <Stack
                    direction="row"
                    spacing={1}
                    alignItems="center"
                    flexWrap="wrap"
                    useFlexGap
                    sx={{ mb: 1 }}
                  >
                    <Pildora texto={program.level} variante="azul" />
                    <Pildora texto={program.duration} variante="gris" />
                  </Stack>
                  <Etiqueta
                    texto={programs.rowLabel}
                    oscuro
                    tamano="chica"
                    sx={{ mb: 0.5 }}
                  />
                  <Typography
                    sx={{
                      color: contenidoTokens.derived.superficieClara,
                      fontSize: { xs: '0.9375rem', md: '1rem' },
                      lineHeight: 1.5,
                    }}
                  >
                    {program.description}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Stack>

          <Box sx={{ mt: { xs: 3, md: 4 } }}>
            <MuiLink
              href={skoolUrl}
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                minHeight: { xs: 44, sm: 'auto' },
                fontWeight: 700,
                fontSize: '1rem',
                color: brandColors.secondary,
                textDecoration: 'none',
                '&:hover': {
                  textDecoration: 'underline',
                },
                '&.Mui-focusVisible, &:focus-visible': {
                  outline: '2px solid',
                  outlineColor: brandColors.secondary,
                  outlineOffset: 3,
                  borderRadius: '4px',
                },
              }}
            >
              {programs.ctaLabel} →
            </MuiLink>
          </Box>
        </Container>
      </Box>

      {/* 4. CIERRE (sección azul completa) */}
      <Box
        component="section"
        sx={{
          bgcolor: brandColors.primary,
          color: contenidoTokens.derived.superficieClara,
          py: { xs: 4.5, md: 8.5 },
          borderBottom: `1px solid ${alpha(brandColors.white, 0.16)}`,
        }}
      >
        <Container maxWidth="lg">
          <Titular
            texto={closing.titleText}
            acento={closing.titleAccent}
            variante="oscuro"
          />
          <Typography
            sx={{
              color: contenidoTokens.derived.superficieClara,
              fontSize: { xs: '0.96875rem', md: '1.1875rem' },
              lineHeight: 1.5,
              maxWidth: 560,
              mt: 1.5,
            }}
          >
            {closing.description}
          </Typography>

          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={{ xs: 1.5, sm: 2.75 }}
            alignItems={{ xs: 'stretch', sm: 'center' }}
            sx={{ mt: { xs: 2.25, md: 3.5 } }}
          >
            <Button
              component={isExternalClosingPrimary ? 'a' : NextLink}
              href={closing.primaryCta.href}
              target={isExternalClosingPrimary ? '_blank' : undefined}
              rel={isExternalClosingPrimary ? 'noopener noreferrer' : undefined}
              sx={{
                bgcolor: contenidoColors.tinta,
                color: contenidoTokens.derived.superficieClara,
                fontWeight: 800,
                fontSize: { xs: '1rem', md: '1.0625rem' },
                px: 3.25,
                py: { xs: 1.4, md: 1.75 },
                borderRadius: `${contenidoTokens.radii.boton}px`,
                boxShadow: 'none',
                textTransform: 'none',
                justifyContent: 'center',
                '&:hover': {
                  bgcolor: contenidoColors.oscuro,
                  boxShadow: 'none',
                },
                '&.Mui-focusVisible, &:focus-visible': {
                  outline: '2px solid',
                  outlineColor: brandColors.secondary,
                  outlineOffset: 2,
                },
              }}
            >
              {closing.primaryCta.label}
              <Box
                component="span"
                aria-hidden="true"
                sx={{ color: brandColors.secondary, ml: 1, fontWeight: 800 }}
              >
                →
              </Box>
            </Button>

            <MuiLink
              component={isExternalClosingSecondary ? 'a' : NextLink}
              href={closing.secondaryLink.href}
              target={isExternalClosingSecondary ? '_blank' : undefined}
              rel={
                isExternalClosingSecondary ? 'noopener noreferrer' : undefined
              }
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                minHeight: { xs: 44, sm: 'auto' },
                fontWeight: 700,
                fontSize: '1rem',
                color: contenidoTokens.derived.superficieClara,
                textDecoration: 'none',
                '&:hover': {
                  textDecoration: 'underline',
                },
                '&.Mui-focusVisible, &:focus-visible': {
                  outline: '2px solid',
                  outlineColor: brandColors.secondary,
                  outlineOffset: 3,
                  borderRadius: '4px',
                },
              }}
            >
              {closing.secondaryLink.label}
            </MuiLink>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}
