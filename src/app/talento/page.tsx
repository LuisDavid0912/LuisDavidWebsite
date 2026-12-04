'use client';

import NextLink from 'next/link';
import {
  Box,
  Button,
  Container,
  Fade,
  Grid,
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
  TarjetaContenido,
  Titular,
} from '@/components/contenido';
import { siteContent } from '@/content/site';
import { brandColors, contenidoColors, contenidoTokens } from '@/theme/tokens';

export default function TalentoPage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { hero, benefits, programs, closing } = siteContent.talento;
  const secondaryTextColor = isDark
    ? contenidoTokens.derived.textoSecundarioOscuro
    : contenidoColors.grisTexto;
  const accentColor = isDark ? brandColors.secondary : brandColors.primary;
  const isExternalSecondary = hero.ctaSecondary.href.startsWith('http');

  return (
    <Box
      sx={{
        bgcolor: isDark ? contenidoColors.tinta : brandColors.white,
        color: isDark ? brandColors.white : contenidoColors.tinta,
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
            <Box sx={{ maxWidth: 860 }}>
              <Etiqueta texto={hero.eyebrow} />

              <Titular
                texto={hero.titleBefore}
                nivel="hero"
                component="h1"
                sx={{ mt: { xs: 1.5, md: 2 } }}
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
                  maxWidth: 640,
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
                  component={NextLink}
                  href={hero.ctaPrimary.href}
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
                  }}
                >
                  {hero.ctaPrimary.label}
                  <Box
                    component="span"
                    aria-hidden="true"
                    sx={{ color: brandColors.secondary, ml: 1, fontWeight: 800 }}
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
                    fontWeight: 700,
                    fontSize: '1rem',
                    color: accentColor,
                    py: 0.25,
                  }}
                >
                  {hero.ctaSecondary.label}
                </MuiLink>
              </Stack>
            </Box>
          </Fade>
        </Container>
      </FondoCuadricula>

      {/* 2. CÓMO SE APRENDE */}
      <Box
        component="section"
        id="beneficios"
        sx={{ pt: { xs: 4, md: 8.5 }, pb: { xs: 3.5, md: 8.5 } }}
      >
        <Container maxWidth="lg">
          <Etiqueta texto={benefits.eyebrow} />
          <Titular
            texto={benefits.titleText}
            acento={benefits.titleAccent}
            sx={{ mt: { xs: 1.75, md: 2 } }}
          />

          <Grid
            container
            spacing={{ xs: 1.5, md: 2 }}
            sx={{ mt: { xs: 2, md: 3.5 } }}
          >
            {benefits.items.map((benefit, index) => (
              <Grid item xs={12} md={4} key={benefit.number}>
                <TarjetaContenido sx={{ height: '100%' }}>
                  <Pildora
                    texto={benefit.number}
                    variante={index % 2 === 0 ? 'azul' : 'negra'}
                  />
                  <Typography
                    component="h3"
                    sx={{
                      fontSize: { xs: '1.0625rem', md: '1.1875rem' },
                      fontWeight: 800,
                      lineHeight: 1.25,
                      mt: 1.5,
                      mb: 0.75,
                    }}
                  >
                    {benefit.title}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: { xs: '0.875rem', md: '0.9375rem' },
                      lineHeight: 1.5,
                      color: secondaryTextColor,
                    }}
                  >
                    {benefit.description}
                  </Typography>
                </TarjetaContenido>
              </Grid>
            ))}
          </Grid>

          <BloqueOscuro
            etiqueta={benefits.darkBlockLabel}
            texto={benefits.darkBlockText}
            sx={{ mt: { xs: 2, md: 3 } }}
          />
        </Container>
      </Box>

      {/* 3. RUTAS DE APRENDIZAJE (sección oscura completa) */}
      <Box
        component="section"
        id="programas"
        sx={{
          bgcolor: contenidoColors.tinta,
          color: contenidoTokens.derived.superficieClara,
          py: { xs: 3.5, md: 8.5 },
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
        </Container>
      </Box>

      {/* 4. CIERRE (sección azul completa) */}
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
              component={NextLink}
              href={closing.primaryCta.href}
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
              component={NextLink}
              href={closing.secondaryLink.href}
              sx={{
                fontWeight: 700,
                fontSize: '1rem',
                color: contenidoTokens.derived.superficieClara,
                textDecoration: 'none',
                '&:hover': {
                  textDecoration: 'underline',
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
