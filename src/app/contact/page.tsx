'use client';

import { useEffect, useRef, useState } from 'react';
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
import { LeadCaptureForm } from '@/components';
import {
  BloqueOscuro,
  Etiqueta,
  FondoCuadricula,
  Resaltado,
  TarjetaContenido,
  Titular,
} from '@/components/contenido';
import { siteContent } from '@/content/site';
import { brandColors, contenidoColors, contenidoTokens } from '@/theme/tokens';

export default function ContactPage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { contact } = siteContent;
  const [submitted, setSubmitted] = useState(false);
  const successTitleRef = useRef<HTMLHeadingElement | null>(null);
  const secondaryTextColor = isDark
    ? contenidoTokens.derived.textoSecundarioOscuro
    : contenidoColors.grisTexto;
  const dividerColor = isDark
    ? contenidoTokens.derived.bordeOscuroSutil
    : contenidoColors.borde;

  useEffect(() => {
    if (submitted) {
      const title = successTitleRef.current;
      title?.focus({ preventScroll: true });
      title?.scrollIntoView({ block: 'center' });
    }
  }, [submitted]);

  const handleScrollToForm = () => {
    const el = document.getElementById('contacto');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Box
      sx={{
        bgcolor: isDark ? contenidoColors.tinta : brandColors.white,
        color: isDark ? brandColors.white : contenidoColors.tinta,
        overflowX: 'clip',
      }}
    >
      {/* 1. HERO (con cuadrícula, compacto para que el formulario se asome en escritorio) */}
      <FondoCuadricula
        component="section"
        sx={{
          pt: { xs: 2, sm: 2.5, md: 3 },
          pb: { xs: 3, sm: 3.5, md: 4.5 },
          overflowX: 'clip',
        }}
      >
        <Container maxWidth="lg">
          <Fade in timeout={250}>
            <Box sx={{ maxWidth: 820 }}>
              <Etiqueta texto={contact.eyebrow} />

              <Titular
                texto={contact.hero.titleBefore}
                nivel="hero"
                component="h1"
                sx={{
                  mt: { xs: 1.25, md: 1.5 },
                  fontSize: {
                    xs: 'clamp(2.25rem, 9vw, 3.25rem)',
                    md: 'clamp(3rem, 4.8vw, 4.25rem)',
                  },
                }}
              >
                {' '}
                <Resaltado texto={contact.hero.titleHighlight} />
              </Titular>

              <Typography
                sx={{
                  fontSize: { xs: '0.96875rem', md: '1.125rem' },
                  lineHeight: { xs: 1.48, md: 1.5 },
                  color: secondaryTextColor,
                  mt: { xs: 1.25, md: 1.75 },
                  maxWidth: 620,
                }}
              >
                {contact.hero.lead}
              </Typography>

              <Box sx={{ mt: { xs: 2, md: 2.5 } }}>
                <Button
                  type="button"
                  onClick={handleScrollToForm}
                  data-testid="contact-primary-cta"
                  sx={{
                    bgcolor: brandColors.primary,
                    color: contenidoTokens.derived.superficieClara,
                    fontWeight: 800,
                    fontSize: { xs: '1rem', md: '1.0625rem' },
                    px: 3.25,
                    py: { xs: 1.4, md: 1.5 },
                    borderRadius: `${contenidoTokens.radii.boton}px`,
                    width: { xs: '100%', sm: 'auto' },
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
                  {contact.hero.ctaLabel}
                  <Box
                    component="span"
                    aria-hidden="true"
                    sx={{ color: brandColors.secondary, ml: 1, fontWeight: 800 }}
                  >
                    →
                  </Box>
                </Button>
              </Box>
            </Box>
          </Fade>
        </Container>
      </FondoCuadricula>

      {/* 2. FORMULARIO (7fr, destacada) + QUÉ TE LLEGA (5fr, oscuro) */}
      <Box
        component="section"
        id="contacto"
        sx={{
          py: { xs: 3.5, md: 5.5 },
          borderTop: `1px solid ${dividerColor}`,
          scrollMarginTop: { xs: '56px', md: '64px' },
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '5fr 7fr' },
              gap: { xs: 3, md: 3.5 },
              alignItems: 'stretch',
            }}
          >
            <Box sx={{ order: { xs: 1, md: 2 }, minWidth: 0, display: 'flex' }}>
              <TarjetaContenido
                variante="destacada"
                sx={{
                  width: '100%',
                  height: '100%',
                  p: { xs: 2.5, md: 3.5 },
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: submitted ? 'center' : 'flex-start',
                }}
              >
                {submitted ? (
                  <Fade in key="contact-success" timeout={250}>
                    <Box
                      role="status"
                      aria-live="polite"
                      sx={{
                        py: { xs: 1, md: 2 },
                        maxWidth: 520,
                        mx: 'auto',
                        width: '100%',
                      }}
                    >
                      <Etiqueta texto={contact.successCard.eyebrow} />
                      <Titular
                        ref={successTitleRef}
                        tabIndex={-1}
                        texto={contact.successCard.titleText}
                        acento={contact.successCard.titleAccent}
                        sx={{
                          mt: { xs: 1.25, md: 1.5 },
                          fontSize: {
                            xs: 'clamp(1.75rem, 6.5vw, 2.25rem)',
                            md: 'clamp(2rem, 3.4vw, 2.75rem)',
                          },
                          '&:focus': {
                            outline: 'none',
                          },
                          '&.Mui-focusVisible, &:focus-visible': {
                            outline: '2px solid',
                            outlineColor: isDark
                              ? brandColors.secondary
                              : brandColors.primary,
                            outlineOffset: 4,
                            borderRadius: '6px',
                          },
                        }}
                      />
                      <Typography
                        sx={{
                          fontSize: { xs: '0.96875rem', md: '1.0625rem' },
                          lineHeight: 1.55,
                          color: secondaryTextColor,
                          mt: 1.5,
                          maxWidth: 480,
                        }}
                      >
                        {contact.successCard.description}
                      </Typography>

                      <Button
                        component={NextLink}
                        href={contact.successCard.ctaHref}
                        sx={{
                          bgcolor: brandColors.primary,
                          color: contenidoTokens.derived.superficieClara,
                          fontWeight: 800,
                          fontSize: { xs: '1rem', md: '1.0625rem' },
                          px: 3.25,
                          py: { xs: 1.4, md: 1.6 },
                          borderRadius: `${contenidoTokens.radii.boton}px`,
                          mt: { xs: 2.5, md: 3 },
                          width: { xs: '100%', sm: 'auto' },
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
                        {contact.successCard.ctaLabel}
                        <Box
                          component="span"
                          aria-hidden="true"
                          sx={{ color: brandColors.secondary, ml: 1, fontWeight: 800 }}
                        >
                          →
                        </Box>
                      </Button>
                    </Box>
                  </Fade>
                ) : (
                  <Fade in key="contact-form" timeout={250}>
                    <Box sx={{ width: '100%' }}>
                      <Box sx={{ maxWidth: 600, mx: 'auto', width: '100%' }}>
                        <Etiqueta texto={contact.formEyebrow} />
                        <Titular
                          texto={contact.formTitleText}
                          acento={contact.formTitleAccent}
                          sx={{
                            mt: { xs: 1, md: 1.25 },
                            fontSize: {
                              xs: '1.625rem',
                              sm: '1.875rem',
                              md: '2.25rem',
                            },
                          }}
                        />
                        <Typography
                          sx={{
                            fontSize: { xs: '0.9375rem', md: '1rem' },
                            lineHeight: 1.5,
                            color: secondaryTextColor,
                            mt: 1,
                            mb: 2.5,
                            maxWidth: 560,
                          }}
                        >
                          {contact.formDescription}
                        </Typography>
                      </Box>

                      <LeadCaptureForm
                        variant="contact"
                        source="contact"
                        onSuccess={() => setSubmitted(true)}
                      />
                    </Box>
                  </Fade>
                )}
              </TarjetaContenido>
            </Box>

            <Box sx={{ order: { xs: 2, md: 1 }, minWidth: 0, display: 'flex' }}>
              <BloqueOscuro
                sx={{
                  width: '100%',
                  height: '100%',
                  p: { xs: 2.5, md: 3.5 },
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <Box>
                  <Etiqueta texto={contact.whatYouGet.eyebrow} oscuro />
                  <Stack
                    component="ol"
                    spacing={{ xs: 2.25, md: 2.75 }}
                    sx={{
                      listStyle: 'none',
                      m: 0,
                      p: 0,
                      mt: { xs: 2.25, md: 3 },
                    }}
                  >
                    {contact.whatYouGet.items.map((item) => (
                      <Stack
                        key={item.number}
                        component="li"
                        direction="row"
                        spacing={1.75}
                        alignItems="flex-start"
                      >
                        <Box
                          aria-hidden="true"
                          sx={{
                            width: 32,
                            height: 32,
                            borderRadius: '10px',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            bgcolor: alpha(brandColors.secondary, 0.14),
                            border: `1px solid ${alpha(brandColors.secondary, 0.35)}`,
                            color: brandColors.secondary,
                            fontFamily: contenidoTokens.fonts.mono,
                            fontWeight: 600,
                            fontSize: '0.875rem',
                            lineHeight: 1,
                            mt: 0.15,
                          }}
                        >
                          {item.number}
                        </Box>
                        <Box sx={{ minWidth: 0 }}>
                          <Typography
                            sx={{
                              fontSize: { xs: '0.96875rem', md: '1rem' },
                              fontWeight: 700,
                              lineHeight: 1.35,
                              color: contenidoTokens.derived.superficieClara,
                            }}
                          >
                            {item.title}
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: { xs: '0.875rem', md: '0.9375rem' },
                              lineHeight: 1.45,
                              color: contenidoTokens.derived.textoSecundarioOscuro,
                              mt: 0.35,
                            }}
                          >
                            {item.description}
                          </Typography>
                        </Box>
                      </Stack>
                    ))}
                  </Stack>
                </Box>

                <Box
                  sx={{
                    mt: { xs: 3, md: 4 },
                    pt: 2,
                    borderTop: `1px solid ${contenidoTokens.derived.bordeOscuroSutil}`,
                  }}
                >
                  <Typography
                    sx={{
                      color: contenidoTokens.derived.textoSecundarioOscuro,
                      fontSize: '0.8125rem',
                      mb: 0.25,
                    }}
                  >
                    {contact.directEmailLabel}
                  </Typography>
                  <MuiLink
                    href={`mailto:${contact.email}`}
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      minHeight: { xs: 44, sm: 'auto' },
                      color: brandColors.secondary,
                      fontWeight: 700,
                      fontSize: '0.875rem',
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
                    {contact.email}
                  </MuiLink>
                </Box>
              </BloqueOscuro>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* 3. CIERRE (sección azul completa) */}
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
            texto={contact.closing.titleText}
            acento={contact.closing.titleAccent}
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
            {contact.closing.description}
          </Typography>

          <Button
            component={NextLink}
            href={contact.closing.href}
            sx={{
              bgcolor: contenidoColors.tinta,
              color: contenidoTokens.derived.superficieClara,
              fontWeight: 800,
              fontSize: { xs: '1rem', md: '1.0625rem' },
              px: 3.25,
              py: { xs: 1.4, md: 1.75 },
              borderRadius: `${contenidoTokens.radii.boton}px`,
              mt: { xs: 2.25, md: 3.5 },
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
            {contact.closing.ctaLabel}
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
