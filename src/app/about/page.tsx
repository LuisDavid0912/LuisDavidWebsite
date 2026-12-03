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
  ComparaManoIA,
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
  const secondaryTextColor = isDark
    ? contenidoTokens.derived.textoSecundarioOscuro
    : contenidoColors.grisTexto;
  const accentColor = isDark ? brandColors.secondary : brandColors.primary;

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
                      fontWeight: 700,
                      fontSize: '1rem',
                      color: accentColor,
                      py: 0.25,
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
        sx={{ pt: { xs: 4, md: 8.5 }, pb: { xs: 3, md: 8.5 } }}
      >
        <Container maxWidth="lg">
          <Etiqueta texto={about.story.eyebrow} />
          <Titular
            texto={about.story.titleText}
            acento={about.story.titleAccent}
            sx={{ mt: { xs: 1.75, md: 2 } }}
          />

          <Stack
            spacing={1.75}
            sx={{ mt: { xs: 1.75, md: 2.5 }, maxWidth: 680 }}
          >
            {about.story.paragraphs.map((paragraph) => (
              <Typography
                key={paragraph}
                sx={{
                  fontSize: { xs: '0.96875rem', md: '1.125rem' },
                  lineHeight: 1.55,
                  color: secondaryTextColor,
                }}
              >
                {paragraph}
              </Typography>
            ))}
          </Stack>

          <BloqueOscuro
            etiqueta={about.story.darkBlockLabel}
            texto={about.story.darkBlockText}
            sx={{ mt: { xs: 2.25, md: 3.5 } }}
          />
        </Container>
      </Box>

      {/* 3. MI ENFOQUE */}
      <Box component="section" sx={{ py: { xs: 3, md: 8.5 } }}>
        <Container maxWidth="lg">
          <Etiqueta texto={about.approach.eyebrow} />
          <Titular
            texto={about.approach.titleText}
            acento={about.approach.titleAccent}
            sx={{ mt: { xs: 1.75, md: 2 } }}
          />

          <ComparaManoIA
            manual={about.approach.comparison.manual}
            conIA={about.approach.comparison.conIA}
            sx={{ mt: { xs: 2, md: 3.5 } }}
          />

          <Grid
            container
            spacing={{ xs: 1.5, md: 2 }}
            sx={{ mt: { xs: 1.5, md: 2 } }}
          >
            {about.approach.principles.map((item, index) => (
              <Grid item xs={12} md={4} key={item.id}>
                <TarjetaContenido sx={{ height: '100%' }}>
                  <Pildora
                    texto={item.number}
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
                    {item.title}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: { xs: '0.875rem', md: '0.9375rem' },
                      lineHeight: 1.5,
                      color: secondaryTextColor,
                    }}
                  >
                    {item.description}
                  </Typography>
                </TarjetaContenido>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 4. LO QUE HAGO (sección oscura completa) */}
      <Box
        component="section"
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
            spacing={{ xs: 1.25, md: 1.5 }}
            sx={{ mt: { xs: 2.25, md: 3.5 } }}
          >
            {about.areas.items.map((item) => (
              <Box
                key={item.id}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', md: '230px 1fr' },
                  gap: { xs: 0.5, md: 2 },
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
                    lineHeight: 1.05,
                  }}
                >
                  {item.title}
                </Typography>

                <Box
                  sx={{
                    bgcolor: contenidoColors.azulNoche,
                    border: `2px solid ${brandColors.primary}`,
                    borderRadius: `${contenidoTokens.radii.paso}px`,
                    px: { xs: 1.5, md: 2.25 },
                    py: { xs: 1.25, md: 1.75 },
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
      <Box component="section" sx={{ py: { xs: 3.5, md: 8 } }}>
        <Container maxWidth="lg">
          <TarjetaContenido sx={{ p: { xs: 2.25, md: 4 } }}>
            <Etiqueta texto={about.commitment.eyebrow} />
            <Typography
              sx={{
                fontSize: { xs: '1.0625rem', md: '1.3125rem' },
                lineHeight: 1.55,
                fontWeight: 500,
                maxWidth: 740,
                mt: 1.75,
              }}
            >
              {about.commitment.quote}
            </Typography>

            <Stack
              direction="row"
              spacing={2}
              alignItems="baseline"
              flexWrap="wrap"
              useFlexGap
              sx={{ mt: 2.5 }}
            >
              <Typography
                component="span"
                sx={{
                  fontFamily: contenidoTokens.fonts.accent,
                  fontStyle: 'italic',
                  fontWeight: 700,
                  fontSize: { xs: '1.375rem', md: '1.75rem' },
                  color: accentColor,
                }}
              >
                {about.commitment.signature}
              </Typography>
              <Typography
                component="span"
                sx={{
                  fontFamily: contenidoTokens.fonts.mono,
                  fontSize: '0.75rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: secondaryTextColor,
                }}
              >
                {about.commitment.role}
              </Typography>
            </Stack>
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
                fontWeight: 700,
                fontSize: '1rem',
                color: contenidoTokens.derived.superficieClara,
                textDecoration: 'none',
                '&:hover': {
                  textDecoration: 'underline',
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
