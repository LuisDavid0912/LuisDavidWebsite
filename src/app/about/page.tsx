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
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import {
  BloqueOscuro,
  Etiqueta,
  FondoCuadricula,
  Pildora,
  Resaltado,
  TarjetaContenido,
  Titular,
} from '@/components/contenido';
import { siteContent } from '@/content/site';
import { brandColors, contenidoColors, contenidoTokens } from '@/theme/tokens';

export default function AboutPage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { about } = siteContent;
  const primaryTextColor = isDark ? brandColors.white : contenidoColors.tinta;
  const secondaryTextColor = isDark
    ? contenidoTokens.derived.textoSecundarioOscuro
    : contenidoColors.grisTexto;
  const accentColor = isDark ? brandColors.secondary : brandColors.primary;
  const dividerColor = isDark
    ? contenidoTokens.derived.bordeOscuroSutil
    : contenidoColors.borde;
  const manualLabel = about.approach.comparison.manual.etiqueta.replace(
    /^[×✓]\s*/,
    ''
  );
  const conIALabel = about.approach.comparison.conIA.etiqueta.replace(
    /^[×✓]\s*/,
    ''
  );

  return (
    <Box
      sx={{
        bgcolor: isDark ? contenidoColors.tinta : brandColors.white,
        color: isDark ? brandColors.white : contenidoColors.tinta,
        overflowX: 'clip',
      }}
    >
      {/* 1. HERO (con cuadrícula) */}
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
                gridTemplateColumns: { xs: '1fr', md: '1.15fr 0.85fr' },
                gap: { xs: 3, md: 7 },
                alignItems: 'center',
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <Etiqueta texto={about.hero.eyebrow} />

                <Titular
                  texto={about.hero.titleBefore}
                  nivel="hero"
                  component="h1"
                  sx={{ mt: { xs: 1.5, md: 2 } }}
                >
                  {' '}
                  <Resaltado texto={about.hero.titleHighlight} conPunto />
                </Titular>

                <Typography
                  sx={{
                    fontSize: { xs: '0.96875rem', md: '1.25rem' },
                    lineHeight: { xs: 1.48, md: 1.5 },
                    color: secondaryTextColor,
                    mt: { xs: 1.5, md: 2.25 },
                    maxWidth: 600,
                  }}
                >
                  {about.hero.description}
                </Typography>

                <Stack
                  direction="row"
                  spacing={1}
                  flexWrap="wrap"
                  useFlexGap
                  sx={{ mt: { xs: 1.75, md: 2.5 } }}
                >
                  {about.hero.pills.map((pill) => (
                    <Pildora key={pill} texto={pill} variante="gris" />
                  ))}
                </Stack>

                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={{ xs: 1.25, sm: 2.75 }}
                  alignItems={{ xs: 'stretch', sm: 'center' }}
                  sx={{ mt: { xs: 2.25, md: 3.5 } }}
                >
                  <Button
                    component={NextLink}
                    href={about.hero.primaryCta.href}
                    data-testid="about-primary-cta"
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
                    {about.hero.primaryCta.label}
                    <Box
                      component="span"
                      aria-hidden="true"
                      sx={{ color: brandColors.secondary, ml: 1, fontWeight: 800 }}
                    >
                      →
                    </Box>
                  </Button>

                  <MuiLink
                    component={NextLink}
                    href={about.hero.secondaryLink.href}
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
                    {about.hero.secondaryLink.label}
                  </MuiLink>
                </Stack>
              </Box>

              <Box
                sx={{
                  maxWidth: { xs: '100%', sm: 400, md: '100%' },
                  width: '100%',
                  mx: 'auto',
                }}
              >
                <Box
                  component="img"
                  src={about.hero.photo}
                  alt={about.hero.photoAlt}
                  width={800}
                  height={1200}
                  sx={{
                    width: '100%',
                    aspectRatio: { xs: '4 / 3', sm: '1 / 1', md: '4 / 5' },
                    height: 'auto',
                    objectFit: 'cover',
                    objectPosition: '50% 15%',
                    borderRadius: `${contenidoTokens.radii.foto}px`,
                    display: 'block',
                  }}
                />
              </Box>
            </Box>
          </Fade>
        </Container>
      </FondoCuadricula>

      {/* 2. MI HISTORIA */}
      <Box
        component="section"
        sx={{
          py: { xs: 4.5, md: 9 },
          borderTop: `1px solid ${dividerColor}`,
        }}
      >
        <Container maxWidth="lg">
          <Etiqueta texto={about.story.eyebrow} />
          <Titular
            texto={about.story.titleText}
            acento={about.story.titleAccent}
            sx={{ mt: { xs: 1.75, md: 2 }, maxWidth: 960 }}
          />

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1.15fr 0.85fr' },
              gap: { xs: 3, md: 6 },
              alignItems: 'start',
              mt: { xs: 3, md: 4.5 },
            }}
          >
            <Box sx={{ minWidth: 0, maxWidth: 600 }}>
              {about.story.paragraphs[0] ? (
                <Typography
                  sx={{
                    fontSize: { xs: '1.0625rem', md: '1.3125rem' },
                    fontWeight: 600,
                    lineHeight: 1.55,
                    color: primaryTextColor,
                  }}
                >
                  {about.story.paragraphs[0]}
                </Typography>
              ) : null}

              <Box
                aria-hidden="true"
                sx={{
                  width: 48,
                  height: 2,
                  bgcolor: accentColor,
                  my: { xs: 2, md: 2.75 },
                }}
              />

              <Stack spacing={2}>
                {about.story.paragraphs.slice(1).map((paragraph) => (
                  <Typography
                    key={paragraph}
                    sx={{
                      fontSize: { xs: '0.96875rem', md: '1.0625rem' },
                      lineHeight: 1.7,
                      color: secondaryTextColor,
                    }}
                  >
                    {paragraph}
                  </Typography>
                ))}
              </Stack>
            </Box>

            <Box sx={{ minWidth: 0 }}>
              <BloqueOscuro
                sx={{
                  bgcolor: isDark
                    ? contenidoColors.azulNoche
                    : contenidoColors.tinta,
                  border: isDark ? `2px solid ${brandColors.primary}` : 'none',
                  p: { xs: 2.75, md: 4 },
                }}
              >
                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  spacing={2}
                  sx={{ mb: 2 }}
                >
                  <Etiqueta texto={about.story.darkBlockLabel} oscuro />
                  <Box
                    aria-hidden="true"
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      bgcolor: brandColors.secondary,
                      flexShrink: 0,
                    }}
                  />
                </Stack>
                <Typography
                  sx={{
                    fontSize: { xs: '1.0625rem', md: '1.25rem' },
                    fontWeight: 600,
                    lineHeight: 1.55,
                    color: contenidoTokens.derived.superficieClara,
                  }}
                >
                  {about.story.darkBlockText}
                </Typography>
              </BloqueOscuro>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* 3. MI ENFOQUE */}
      <Box
        component="section"
        sx={{
          py: { xs: 4.5, md: 9 },
          borderTop: `1px solid ${dividerColor}`,
        }}
      >
        <Container maxWidth="lg">
          <Etiqueta texto={about.approach.eyebrow} />
          <Titular
            texto={about.approach.titleText}
            acento={about.approach.titleAccent}
            sx={{ mt: { xs: 1.75, md: 2 }, maxWidth: 960 }}
          />

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
              gap: { xs: 2, md: 3 },
              mt: { xs: 3, md: 4.5 },
            }}
          >
            <TarjetaContenido
              variante="normal"
              sx={{
                height: '100%',
                p: { xs: 2.5, md: 3.5 },
                bgcolor: isDark
                  ? alpha(contenidoColors.oscuro, 0.72)
                  : contenidoTokens.derived.superficieClara,
              }}
            >
              <Stack
                direction="row"
                spacing={1.5}
                alignItems="center"
                sx={{ mb: 2 }}
              >
                <Box
                  aria-hidden="true"
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    bgcolor: alpha(
                      contenidoColors.rojoAlerta,
                      isDark ? 0.16 : 0.1
                    ),
                    color: contenidoColors.rojoAlerta,
                  }}
                >
                  <CloseRoundedIcon sx={{ fontSize: 18 }} aria-hidden="true" />
                </Box>
                <Typography
                  component="p"
                  sx={{
                    fontFamily: contenidoTokens.fonts.mono,
                    fontWeight: 700,
                    fontSize: '0.75rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: secondaryTextColor,
                    m: 0,
                  }}
                >
                  {manualLabel}
                </Typography>
              </Stack>
              <Typography
                sx={{
                  fontSize: { xs: '0.96875rem', md: '1.0625rem' },
                  lineHeight: 1.65,
                  color: secondaryTextColor,
                }}
              >
                {about.approach.comparison.manual.texto}
              </Typography>
            </TarjetaContenido>

            <TarjetaContenido
              variante="destacada"
              sx={{
                height: '100%',
                p: { xs: 2.5, md: 3.5 },
                bgcolor: isDark
                  ? contenidoColors.azulNoche
                  : contenidoTokens.derived.superficieClara,
              }}
            >
              <Stack
                direction="row"
                spacing={1.5}
                alignItems="center"
                sx={{ mb: 2 }}
              >
                <Box
                  aria-hidden="true"
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    bgcolor: accentColor,
                    color: isDark
                      ? contenidoColors.tinta
                      : contenidoTokens.derived.superficieClara,
                  }}
                >
                  <CheckRoundedIcon sx={{ fontSize: 18 }} aria-hidden="true" />
                </Box>
                <Typography
                  component="p"
                  sx={{
                    fontFamily: contenidoTokens.fonts.mono,
                    fontWeight: 700,
                    fontSize: '0.75rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: accentColor,
                    m: 0,
                  }}
                >
                  {conIALabel}
                </Typography>
              </Stack>
              <Typography
                sx={{
                  fontSize: { xs: '1rem', md: '1.125rem' },
                  fontWeight: 600,
                  lineHeight: 1.6,
                  color: isDark
                    ? contenidoTokens.derived.superficieClara
                    : contenidoColors.tinta,
                }}
              >
                {about.approach.comparison.conIA.texto}
              </Typography>
            </TarjetaContenido>
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
              columnGap: { xs: 0, md: 4, lg: 5 },
              rowGap: { xs: 0, md: 4 },
              mt: { xs: 4, md: 6 },
            }}
          >
            {about.approach.principles.map((item, index) => (
              <Box
                key={item.id}
                sx={{
                  borderTop: `1px solid ${dividerColor}`,
                  pt: { xs: 2.5, md: 3 },
                  pb: {
                    xs: index === about.approach.principles.length - 1 ? 0 : 2.5,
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
                  {item.number}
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
                    {item.title}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: { xs: '0.9375rem', md: '0.96875rem' },
                      lineHeight: 1.6,
                      color: secondaryTextColor,
                    }}
                  >
                    {item.description}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* 4. LO QUE HAGO (sección oscura completa) */}
      <Box
        component="section"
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
          <Etiqueta texto={about.areas.eyebrow} oscuro />
          <Titular
            texto={about.areas.titleText}
            acento={about.areas.titleAccent}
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
            {about.areas.description}
          </Typography>

          <Stack
            spacing={{ xs: 2, md: 1.75 }}
            sx={{ mt: { xs: 2.25, md: 3.5 } }}
          >
            {about.areas.items.map((item) => (
              <Box
                key={item.id}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', md: '230px 1fr' },
                  gap: { xs: 1, md: 2.5 },
                  alignItems: 'center',
                }}
              >
                <Typography
                  component="h3"
                  sx={{
                    fontFamily: contenidoTokens.fonts.display,
                    fontWeight: 400,
                    fontSize: { xs: '1.125rem', md: '1.625rem' },
                    color: brandColors.secondary,
                    textTransform: 'uppercase',
                    lineHeight: 1.18,
                    pt: '0.14em',
                  }}
                >
                  {item.title}
                </Typography>

                <Box
                  sx={{
                    bgcolor: contenidoColors.azulNoche,
                    border: `2px solid ${brandColors.primary}`,
                    borderRadius: `${contenidoTokens.radii.paso}px`,
                    px: { xs: 2, md: 2.5 },
                    py: { xs: 1.75, md: 2 },
                  }}
                >
                  <Etiqueta
                    texto={about.areas.rowLabel}
                    oscuro
                    tamano="chica"
                    sx={{ mb: 0.5 }}
                  />
                  <Typography
                    sx={{
                      color: contenidoTokens.derived.superficieClara,
                      fontSize: { xs: '0.9375rem', md: '1rem' },
                      lineHeight: 1.48,
                    }}
                  >
                    {item.description}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Stack>
        </Container>
      </Box>

      {/* 5. MI COMPROMISO */}
      <Box component="section" sx={{ py: { xs: 4.5, md: 8.5 } }}>
        <Container maxWidth="lg">
          <TarjetaContenido sx={{ p: { xs: 2.75, md: 4.5 } }}>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: '1fr auto' },
                gap: { xs: 2.5, md: 5 },
                alignItems: 'end',
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <Etiqueta texto={about.commitment.eyebrow} />
                <Typography
                  component="span"
                  aria-hidden="true"
                  sx={{
                    display: 'block',
                    fontFamily: contenidoTokens.fonts.accent,
                    fontStyle: 'italic',
                    fontWeight: 700,
                    fontSize: { xs: '2.75rem', md: '3.75rem' },
                    lineHeight: 0.65,
                    color: alpha(accentColor, isDark ? 0.45 : 0.25),
                    mt: { xs: 2, md: 2.5 },
                    mb: 0.5,
                  }}
                >
                  “
                </Typography>
                <Typography
                  sx={{
                    fontSize: { xs: '1.0625rem', md: '1.3125rem' },
                    lineHeight: 1.55,
                    fontWeight: 500,
                    maxWidth: 680,
                    color: primaryTextColor,
                  }}
                >
                  {about.commitment.quote}
                </Typography>
              </Box>

              <Box
                sx={{
                  minWidth: 0,
                  pt: { xs: 2, md: 0 },
                  pl: { xs: 0, md: 4 },
                  borderTop: { xs: `1px solid ${dividerColor}`, md: 'none' },
                  borderLeft: { xs: 'none', md: `1px solid ${dividerColor}` },
                  textAlign: { xs: 'left', md: 'right' },
                }}
              >
                <Typography
                  component="p"
                  sx={{
                    fontFamily: contenidoTokens.fonts.accent,
                    fontStyle: 'italic',
                    fontWeight: 700,
                    fontSize: { xs: '1.5rem', md: '1.875rem' },
                    lineHeight: 1.15,
                    color: accentColor,
                    m: 0,
                  }}
                >
                  {about.commitment.signature}
                </Typography>
                <Typography
                  component="p"
                  sx={{
                    fontFamily: contenidoTokens.fonts.mono,
                    fontSize: '0.75rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: secondaryTextColor,
                    mt: 0.75,
                    mb: 0,
                  }}
                >
                  {about.commitment.role}
                </Typography>
              </Box>
            </Box>
          </TarjetaContenido>
        </Container>
      </Box>

      {/* 6. CIERRE (sección azul completa) */}
      <Box
        component="section"
        sx={{
          bgcolor: brandColors.primary,
          color: contenidoTokens.derived.superficieClara,
          py: { xs: 4, md: 8.5 },
          borderBottom: `1px solid ${alpha(brandColors.white, 0.16)}`,
        }}
      >
        <Container maxWidth="lg">
          <Titular
            texto={about.closing.titleText}
            acento={about.closing.titleAccent}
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
            {about.closing.description}
          </Typography>

          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={{ xs: 1.5, sm: 2.75 }}
            alignItems={{ xs: 'stretch', sm: 'center' }}
            sx={{ mt: { xs: 2.25, md: 3.5 } }}
          >
            <Button
              component={NextLink}
              href={about.closing.primaryCta.href}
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
              {about.closing.primaryCta.label}
              <Box
                component="span"
                aria-hidden="true"
                sx={{ color: brandColors.secondary, ml: 1, fontWeight: 800 }}
              >
                →
              </Box>
            </Button>

            <MuiLink
              component={NextLink}
              href={about.closing.secondaryLink.href}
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
              {about.closing.secondaryLink.label}
            </MuiLink>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}
