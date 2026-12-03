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
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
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
  const secondaryTextColor = isDark
    ? contenidoTokens.derived.textoSecundarioOscuro
    : contenidoColors.grisTexto;
  const accentColor = isDark ? brandColors.secondary : brandColors.primary;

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
      }}
    >
      {/* 1. HERO (con cuadrícula) */}
      <FondoCuadricula
        component="section"
        sx={{
          pt: { xs: 2.5, sm: 4, md: 5 },
          pb: { xs: 4, sm: 6, md: 9 },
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
                sx={{ mt: { xs: 1.5, md: 2 } }}
              >
                {' '}
                <Resaltado texto={contact.hero.titleHighlight} />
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
                {contact.hero.lead}
              </Typography>

              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={{ xs: 1.25, sm: 2.75 }}
                alignItems={{ xs: 'stretch', sm: 'center' }}
                sx={{ mt: { xs: 2.25, md: 3.5 } }}
              >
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
                  {contact.hero.ctaLabel}
                  <Box
                    component="span"
                    aria-hidden="true"
                    sx={{ color: brandColors.secondary, ml: 1, fontWeight: 800 }}
                  >
                    →
                  </Box>
                </Button>

                <MuiLink
                  href={`mailto:${contact.email}`}
                  sx={{
                    fontWeight: 700,
                    fontSize: '1rem',
                    color: accentColor,
                    py: 0.25,
                  }}
                >
                  {contact.email}
                </MuiLink>
              </Stack>
            </Box>
          </Fade>
        </Container>
      </FondoCuadricula>

      {/* 2. FORMULARIO + CALIFICACIÓN */}
      <Box
        component="section"
        id="contacto"
        sx={{ pt: { xs: 4, md: 8.5 }, pb: { xs: 4.5, md: 9 } }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 3, md: 4 }} alignItems="flex-start">
            <Grid item xs={12} md={7} sx={{ order: { xs: 1, md: 2 } }}>
              <TarjetaContenido sx={{ p: { xs: 2.25, md: 3.5 } }}>
                <Etiqueta texto={contact.formEyebrow} />
                <Titular
                  texto={contact.formTitleText}
                  acento={contact.formTitleAccent}
                  sx={{ mt: { xs: 1.5, md: 1.75 } }}
                />
                <Typography
                  sx={{
                    fontSize: { xs: '0.9375rem', md: '1.0625rem' },
                    lineHeight: 1.5,
                    color: secondaryTextColor,
                    mt: 1.25,
                    mb: 3,
                    maxWidth: 560,
                  }}
                >
                  {contact.formDescription}
                </Typography>

                <LeadCaptureForm variant="contact" />
              </TarjetaContenido>
            </Grid>

            <Grid item xs={12} md={5} sx={{ order: { xs: 2, md: 1 } }}>
              <BloqueOscuro
                etiqueta={contact.qualificationLabel}
                sx={{ p: { xs: 2.5, md: 3.5 } }}
              >
                <Stack spacing={1.75} sx={{ mt: 1 }}>
                  {contact.qualificationPlainItems.map((item) => (
                    <Stack
                      key={item}
                      direction="row"
                      spacing={1.5}
                      alignItems="flex-start"
                    >
                      <CheckCircleOutlineIcon
                        aria-hidden="true"
                        sx={{
                          color: brandColors.secondary,
                          fontSize: '1.25rem',
                          mt: 0.2,
                          flexShrink: 0,
                        }}
                      />
                      <Typography
                        sx={{
                          fontSize: { xs: '0.9375rem', md: '1rem' },
                          lineHeight: 1.5,
                          color: contenidoTokens.derived.superficieClara,
                        }}
                      >
                        {item}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>

                <Box
                  sx={{
                    mt: 3,
                    pt: 2.5,
                    borderTop: `1px solid ${contenidoTokens.derived.bordeOscuroSutil}`,
                  }}
                >
                  <Typography
                    sx={{
                      color: contenidoTokens.derived.textoSecundarioOscuro,
                      fontSize: '0.8125rem',
                      mb: 0.5,
                    }}
                  >
                    {contact.directEmailLabel}
                  </Typography>
                  <MuiLink
                    href={`mailto:${contact.email}`}
                    sx={{
                      color: brandColors.secondary,
                      fontWeight: 700,
                      fontSize: '0.9375rem',
                      textDecoration: 'none',
                      '&:hover': {
                        textDecoration: 'underline',
                      },
                    }}
                  >
                    {contact.email}
                  </MuiLink>
                </Box>
              </BloqueOscuro>
            </Grid>
          </Grid>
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
