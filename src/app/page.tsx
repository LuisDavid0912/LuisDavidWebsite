'use client';

import type { ReactNode } from 'react';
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
import ChatBubbleOutlineOutlinedIcon from '@mui/icons-material/ChatBubbleOutlineOutlined';
import EditNoteOutlinedIcon from '@mui/icons-material/EditNoteOutlined';
import PeopleOutlineOutlinedIcon from '@mui/icons-material/PeopleOutlineOutlined';
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined';
import { LeadCaptureForm } from '@/components';
import {
  BloqueOscuro,
  ChatEjemplo,
  ComparaManoIA,
  Etiqueta,
  FondoCuadricula,
  NumeroPaso,
  Pildora,
  Resaltado,
  TarjetaContenido,
  Titular,
} from '@/components/contenido';
import { siteContent } from '@/content/site';
import { brandColors, contenidoColors, contenidoTokens } from '@/theme/tokens';

function getHelpIcon(id: string, color: string): ReactNode {
  const sx = { color, fontSize: { xs: 24, md: 28 } };

  switch (id) {
    case 'mensajes':
      return <ChatBubbleOutlineOutlinedIcon sx={sx} aria-hidden="true" />;
    case 'contenido':
      return <EditNoteOutlinedIcon sx={sx} aria-hidden="true" />;
    case 'seguimiento':
      return <PeopleOutlineOutlinedIcon sx={sx} aria-hidden="true" />;
    case 'en-linea':
      return <StorefrontOutlinedIcon sx={sx} aria-hidden="true" />;
    default:
      return null;
  }
}

export default function Home() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { home, guia, newsletter } = siteContent;
  const formattedGuidePrice = `$${guia.precio.toLocaleString('es-MX')} ${guia.moneda}`;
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
      {/* 1. INICIO (con cuadrícula) */}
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
                gridTemplateColumns: { xs: '1fr', md: '1.1fr 0.9fr' },
                gap: { xs: 2.5, md: 7 },
                alignItems: 'center',
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <Etiqueta texto={home.hero.eyebrow} />

                <Titular
                  texto={home.hero.titleBefore.trim()}
                  nivel="hero"
                  component="h1"
                  sx={{ mt: { xs: 1.5, md: 2 } }}
                >
                  {' '}
                  <Resaltado texto={home.hero.titleHighlight} conPunto />
                </Titular>

                <Typography
                  sx={{
                    fontSize: { xs: '0.96875rem', md: '1.25rem' },
                    lineHeight: { xs: 1.45, md: 1.5 },
                    color: secondaryTextColor,
                    mt: { xs: 1.25, md: 2.25 },
                    maxWidth: 600,
                  }}
                >
                  {home.hero.description}
                </Typography>

                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={{ xs: 1, sm: 2.75 }}
                  alignItems={{ xs: 'stretch', sm: 'center' }}
                  sx={{ mt: { xs: 2, md: 3.75 } }}
                >
                  <Button
                    component={NextLink}
                    href={home.hero.primaryCta.href}
                    data-testid="hero-primary-cta"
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
                    {home.hero.primaryCta.label}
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
                    href={home.hero.secondaryLink.href}
                    sx={{
                      fontWeight: 700,
                      fontSize: '1rem',
                      color: accentColor,
                      textAlign: { xs: 'left', sm: 'left' },
                      py: 0.25,
                    }}
                  >
                    {home.hero.secondaryLink.label}
                  </MuiLink>
                </Stack>
              </Box>

              <Box
                sx={{
                  position: 'relative',
                  maxWidth: { xs: '100%', sm: 400, md: '100%' },
                  width: '100%',
                  mx: 'auto',
                  pb: 0,
                }}
              >
                <Box sx={{ position: 'relative' }}>
                  <Box
                    component="img"
                    src={home.hero.photo}
                    alt={home.hero.photoAlt}
                    width={1120}
                    height={1400}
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

                  <Box
                    sx={{
                      position: 'absolute',
                      top: { xs: 12, md: 28 },
                      right: { xs: 12, md: -14 },
                      bgcolor: isDark
                        ? contenidoColors.oscuro
                        : contenidoTokens.derived.superficieClara,
                      color: isDark ? brandColors.white : contenidoColors.tinta,
                      border: `1px solid ${
                        isDark
                          ? contenidoTokens.derived.bordeOscuroSutil
                          : contenidoColors.borde
                      }`,
                      borderRadius: `${contenidoTokens.radii.resaltado}px`,
                      px: { xs: 1.5, md: 1.75 },
                      py: { xs: 0.75, md: 1 },
                      fontWeight: 700,
                      fontSize: { xs: '0.8125rem', md: '0.9375rem' },
                      lineHeight: 1.2,
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        top: -4,
                        right: -4,
                        width: 12,
                        height: 12,
                        borderRadius: '50%',
                        bgcolor: contenidoColors.rojoAlerta,
                      },
                    }}
                  >
                    {home.hero.badge}
                  </Box>
                </Box>

                <ChatEjemplo
                  encabezado={home.hero.chat.header}
                  mensajeCliente={home.hero.chat.clientMessage}
                  respuestaIA={home.hero.chat.aiReply}
                  insignia={home.hero.chat.badge}
                  sx={{
                    position: { xs: 'static', md: 'absolute' },
                    mt: { xs: 1.5, md: 0 },
                    left: { md: -44 },
                    bottom: { md: 48 },
                    width: { xs: '100%', md: 270 },
                    maxWidth: { xs: '100%', md: 270 },
                  }}
                />
              </Box>
            </Box>
          </Fade>
        </Container>
      </FondoCuadricula>

      {/* 2. TE ENTIENDO */}
      <Box component="section" sx={{ pt: { xs: 4, md: 8.5 }, pb: { xs: 2.75, md: 8.5 } }}>
        <Container maxWidth="lg">
          <Etiqueta texto={home.problem.eyebrow} />
          <Titular
            texto={home.problem.titleText}
            acento={home.problem.titleAccent}
            sx={{ mt: { xs: 1.75, md: 2 } }}
          />
          <Typography
            sx={{
              fontSize: { xs: '0.96875rem', md: '1.1875rem' },
              lineHeight: 1.48,
              color: secondaryTextColor,
              mt: 1.25,
              maxWidth: 640,
            }}
          >
            {home.problem.paragraphs[0]}
          </Typography>

          <ComparaManoIA
            manual={home.problem.comparison.manual}
            conIA={home.problem.comparison.conIA}
            sx={{ mt: { xs: 1.5, md: 3.5 } }}
          />

          <BloqueOscuro
            etiqueta={home.problem.darkBlockLabel}
            texto={home.problem.paragraphs[1]}
            sx={{ mt: { xs: 1.5, md: 2.75 }, p: { xs: 2, md: '24px 26px' } }}
          />
        </Container>
      </Box>

      {/* 3. CÓMO TE AYUDO */}
      <Box component="section" sx={{ py: { xs: 2.75, md: 8.5 } }}>
        <Container maxWidth="lg">
          <Etiqueta texto={home.howIHelp.eyebrow} />
          <Titular
            texto={home.howIHelp.titleText}
            acento={home.howIHelp.titleAccent}
            sx={{ mt: { xs: 1.75, md: 2 } }}
          />

          <Grid
            container
            spacing={{ xs: 1.25, md: 2 }}
            sx={{ mt: { xs: 1.75, md: 3.5 } }}
          >
            {home.howIHelp.items.map((item) => (
              <Grid item xs={6} md={3} key={item.id}>
                <TarjetaContenido
                  sx={{ height: '100%', p: { xs: 1.5, md: '20px 22px' } }}
                >
                  <Box>{getHelpIcon(item.id, accentColor)}</Box>
                  <Typography
                    component="h3"
                    sx={{
                      fontSize: { xs: '0.96875rem', md: '1.1875rem' },
                      fontWeight: 800,
                      lineHeight: 1.25,
                      mt: 1,
                      mb: 0.5,
                    }}
                  >
                    {item.title}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: { xs: '0.8125rem', md: '0.9375rem' },
                      lineHeight: 1.4,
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

      {/* 4. SIN CUENTOS (sección oscura completa) */}
      <Box
        component="section"
        sx={{
          bgcolor: contenidoColors.tinta,
          color: contenidoTokens.derived.superficieClara,
          py: { xs: 2.75, md: 8.5 },
          borderTop: isDark
            ? `1px solid ${contenidoTokens.derived.bordeOscuroSutil}`
            : 'none',
          borderBottom: isDark
            ? `1px solid ${contenidoTokens.derived.bordeOscuroSutil}`
            : 'none',
        }}
      >
        <Container maxWidth="lg">
          <Etiqueta texto={home.myBusiness.eyebrow} oscuro />
          <Titular
            texto={home.myBusiness.titleText}
            acento={home.myBusiness.titleAccent}
            variante="oscuro"
            sx={{ mt: { xs: 1.75, md: 2 } }}
          />
          <Typography
            sx={{
              color: contenidoTokens.derived.textoSecundarioOscuro,
              fontSize: { xs: '0.9375rem', md: '1.1875rem' },
              lineHeight: 1.42,
              maxWidth: 640,
              mt: 1,
            }}
          >
            {home.myBusiness.description}
          </Typography>

          <Stack spacing={{ xs: 1, md: 1.5 }} sx={{ mt: { xs: 1.75, md: 3.5 } }}>
            {home.myBusiness.items.map((item) => {
              const hasImage = Boolean(item.imagen && item.imagen.trim());

              return (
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
                      px: { xs: 1.5, md: 2.25 },
                      py: { xs: 1, md: 1.75 },
                    }}
                  >
                    {hasImage ? (
                      <Box
                        component="img"
                        src={item.imagen}
                        alt={item.title}
                        sx={{
                          width: '100%',
                          maxHeight: 220,
                          objectFit: 'cover',
                          borderRadius: '10px',
                          mb: 1.25,
                          display: 'block',
                        }}
                      />
                    ) : null}
                    <Etiqueta
                      texto={home.myBusiness.rowLabel}
                      oscuro
                      tamano="chica"
                      sx={{ mb: 0.5 }}
                    />
                    <Typography
                      sx={{
                        color: contenidoTokens.derived.superficieClara,
                        fontSize: { xs: '0.9375rem', md: '1rem' },
                        lineHeight: 1.45,
                      }}
                    >
                      {item.description}
                    </Typography>
                  </Box>
                </Box>
              );
            })}
          </Stack>
        </Container>
      </Box>

      {/* 5. POR DÓNDE EMPEZAR (con cuadrícula) */}
      <FondoCuadricula component="section" sx={{ py: { xs: 2.75, md: 8.5 } }}>
        <Container maxWidth="lg">
          <Etiqueta texto={home.start.eyebrow} />
          <Titular
            texto={home.start.titleText}
            acento={home.start.titleAccent}
            sx={{ mt: { xs: 1.75, md: 2 } }}
          />

          <Stack spacing={{ xs: 1, md: 1.75 }} sx={{ mt: { xs: 1.75, md: 3.5 } }}>
            {/* Paso 1 */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '56px 1fr', md: '72px 1fr' },
                gap: { xs: 1.25, md: 2 },
                alignItems: 'center',
              }}
            >
              <NumeroPaso
                numero={home.start.step1.displayNumber}
                variante="azul"
              />
              <TarjetaContenido
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', md: 'row' },
                  justifyContent: 'space-between',
                  alignItems: { xs: 'flex-start', md: 'center' },
                  gap: { xs: 0.75, md: 2 },
                  p: { xs: 1.5, md: '20px 22px' },
                }}
              >
                <Box sx={{ minWidth: 0 }}>
                  <Typography
                    component="h3"
                    sx={{
                      fontSize: { xs: '1.0625rem', md: '1.25rem' },
                      fontWeight: 800,
                      lineHeight: 1.25,
                    }}
                  >
                    {home.start.step1.title}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: { xs: '0.84375rem', md: '0.9375rem' },
                      color: secondaryTextColor,
                      lineHeight: 1.4,
                      mt: 0.4,
                    }}
                  >
                    {home.start.step1.description}
                  </Typography>
                  <MuiLink
                    component={NextLink}
                    href={home.start.step1.href}
                    sx={{
                      display: 'inline-block',
                      mt: 0.5,
                      fontWeight: 700,
                      fontSize: '0.875rem',
                      color: accentColor,
                    }}
                  >
                    {home.start.step1.ctaLabel} →
                  </MuiLink>
                </Box>
                <Pildora texto={home.start.step1.pill} variante="gris" />
              </TarjetaContenido>
            </Box>

            {/* Paso 2 */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '56px 1fr', md: '72px 1fr' },
                gap: { xs: 1.25, md: 2 },
                alignItems: 'center',
              }}
            >
              <NumeroPaso
                numero={home.start.step2.displayNumber}
                variante="tinta"
              />
              <TarjetaContenido
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', md: 'row' },
                  justifyContent: 'space-between',
                  alignItems: { xs: 'flex-start', md: 'center' },
                  gap: { xs: 0.75, md: 2 },
                  p: { xs: 1.5, md: '20px 22px' },
                }}
              >
                <Box sx={{ minWidth: 0 }}>
                  <Typography
                    component="h3"
                    sx={{
                      fontSize: { xs: '1.0625rem', md: '1.25rem' },
                      fontWeight: 800,
                      lineHeight: 1.25,
                    }}
                  >
                    {home.start.step2.title}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: { xs: '0.84375rem', md: '0.9375rem' },
                      color: secondaryTextColor,
                      lineHeight: 1.4,
                      mt: 0.4,
                    }}
                  >
                    {home.start.step2.description}
                  </Typography>
                  <MuiLink
                    component={NextLink}
                    href={home.start.step2.href}
                    sx={{
                      display: 'inline-block',
                      mt: 0.5,
                      fontWeight: 700,
                      fontSize: '0.875rem',
                      color: accentColor,
                    }}
                  >
                    {home.start.step2.linkLabel} →
                  </MuiLink>
                </Box>
                <Pildora texto={formattedGuidePrice} variante="azul" />
              </TarjetaContenido>
            </Box>

            {/* Paso 3 */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '56px 1fr', md: '72px 1fr' },
                gap: { xs: 1.25, md: 2 },
                alignItems: 'center',
              }}
            >
              <NumeroPaso
                numero={home.start.step3.displayNumber}
                variante="azul"
              />
              <TarjetaContenido
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', md: 'row' },
                  justifyContent: 'space-between',
                  alignItems: { xs: 'flex-start', md: 'center' },
                  gap: { xs: 0.75, md: 2 },
                  p: { xs: 1.5, md: '20px 22px' },
                }}
              >
                <Box sx={{ minWidth: 0 }}>
                  <Typography
                    component="h3"
                    sx={{
                      fontSize: { xs: '1.0625rem', md: '1.25rem' },
                      fontWeight: 800,
                      lineHeight: 1.25,
                    }}
                  >
                    {home.start.step3.title}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: { xs: '0.84375rem', md: '0.9375rem' },
                      color: secondaryTextColor,
                      lineHeight: 1.4,
                      mt: 0.4,
                    }}
                  >
                    {home.start.step3.description}
                  </Typography>
                  {home.start.step3.disponible ? (
                    <MuiLink
                      component={NextLink}
                      href={home.start.step3.href}
                      sx={{
                        display: 'inline-block',
                        mt: 0.5,
                        fontWeight: 700,
                        fontSize: '0.875rem',
                        color: accentColor,
                      }}
                    >
                      {home.start.step3.linkLabel} →
                    </MuiLink>
                  ) : null}
                </Box>
                {home.start.step3.disponible ? (
                  <Pildora texto={home.start.step3.price} variante="azul" />
                ) : (
                  <Pildora texto={home.start.step3.soonLabel} variante="gris" />
                )}
              </TarjetaContenido>
            </Box>
          </Stack>
        </Container>
      </FondoCuadricula>

      {/* 6. SOBRE MÍ CORTO */}
      <Box component="section" sx={{ py: { xs: 2.75, md: 7.5 } }}>
        <Container maxWidth="lg">
          <TarjetaContenido sx={{ p: { xs: 1.75, md: 3.5 } }}>
            <Stack
              direction="row"
              spacing={{ xs: 1.75, sm: 3 }}
              alignItems={{ xs: 'flex-start', sm: 'center' }}
            >
              <Box
                component="img"
                src={home.aboutShort.photo}
                alt={home.aboutShort.photoAlt}
                width={800}
                height={1200}
                sx={{
                  width: { xs: 56, sm: 76 },
                  height: { xs: 56, sm: 76 },
                  aspectRatio: '1 / 1',
                  objectFit: 'cover',
                  objectPosition: '50% 15%',
                  borderRadius: '50%',
                  flexShrink: 0,
                  display: 'block',
                }}
              />
              <Stack spacing={1} sx={{ minWidth: 0 }}>
                <Typography
                  sx={{
                    fontSize: { xs: '0.9rem', md: '1.0625rem' },
                    lineHeight: { xs: 1.45, md: 1.55 },
                    maxWidth: 680,
                  }}
                >
                  {home.aboutShort.text}
                </Typography>
                <Stack
                  direction="row"
                  spacing={2}
                  alignItems="baseline"
                  flexWrap="wrap"
                  useFlexGap
                >
                  <Typography
                    component="span"
                    sx={{
                      fontFamily: contenidoTokens.fonts.accent,
                      fontStyle: 'italic',
                      fontWeight: 700,
                      fontSize: { xs: '1.1875rem', md: '1.5rem' },
                      color: accentColor,
                    }}
                  >
                    {home.aboutShort.signature}
                  </Typography>
                  <MuiLink
                    component={NextLink}
                    href={home.aboutShort.href}
                    sx={{
                      fontWeight: 700,
                      fontSize: '0.9375rem',
                      color: accentColor,
                    }}
                  >
                    {home.aboutShort.linkLabel}
                  </MuiLink>
                </Stack>
              </Stack>
            </Stack>
          </TarjetaContenido>
        </Container>
      </Box>

      {/* 7. NEWSLETTER */}
      <Box component="section" id="newsletter" sx={{ py: { xs: 2.75, md: 7.5 }, scrollMarginTop: { xs: '56px', md: '64px' } }}>
        <Container maxWidth="lg">
          <Etiqueta texto={newsletter.subtitle} />
          <Titular
            texto={home.newsletter.titleText}
            acento={home.newsletter.titleAccent}
            sx={{ mt: { xs: 1.75, md: 2 } }}
          />
          <Typography
            sx={{
              fontSize: { xs: '0.9375rem', md: '1.125rem' },
              color: secondaryTextColor,
              mt: 1,
              maxWidth: 600,
            }}
          >
            {newsletter.description}
          </Typography>

          <Box sx={{ mt: { xs: 1.75, md: 3 }, maxWidth: 720 }}>
            <LeadCaptureForm variant="compact" />
          </Box>
        </Container>
      </Box>

      {/* 8. CIERRE (sección azul completa) */}
      <Box
        component="section"
        sx={{
          bgcolor: brandColors.primary,
          color: contenidoTokens.derived.superficieClara,
          py: { xs: 3.25, md: 8.5 },
          borderBottom: `1px solid ${alpha(brandColors.white, 0.16)}`,
        }}
      >
        <Container maxWidth="lg">
          <Titular
            texto={home.closing.titleText}
            acento={home.closing.titleAccent}
            variante="oscuro"
          />
          <Typography
            sx={{
              color: contenidoTokens.derived.superficieClara,
              fontSize: { xs: '0.96875rem', md: '1.1875rem' },
              lineHeight: 1.48,
              maxWidth: 560,
              mt: 1.25,
            }}
          >
            {home.closing.description}
          </Typography>

          <Button
            component={NextLink}
            href={home.closing.href}
            sx={{
              bgcolor: contenidoColors.tinta,
              color: contenidoTokens.derived.superficieClara,
              fontWeight: 800,
              fontSize: { xs: '1rem', md: '1.0625rem' },
              px: 3.25,
              py: { xs: 1.4, md: 1.75 },
              borderRadius: `${contenidoTokens.radii.boton}px`,
              mt: { xs: 2, md: 3.5 },
              width: { xs: '100%', sm: 'auto' },
              boxShadow: 'none',
              textTransform: 'none',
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
            {home.closing.ctaLabel}
            <Box
              component="span"
              aria-hidden="true"
              sx={{ color: brandColors.secondary, ml: 1, fontWeight: 800 }}
            >
              →
            </Box>
          </Button>
        </Container>
      </Box>
    </Box>
  );
}
