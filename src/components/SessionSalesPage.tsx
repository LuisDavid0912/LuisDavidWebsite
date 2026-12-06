'use client';

import { useEffect, useState } from 'react';
import NextLink from 'next/link';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Container,
  Fade,
  Grid,
  Link,
  Stack,
  Typography,
} from '@mui/material';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import HighlightOffRoundedIcon from '@mui/icons-material/HighlightOffRounded';
import { alpha, darken, useTheme } from '@mui/material/styles';
import {
  BloqueOscuro,
  Etiqueta,
  FondoCuadricula,
  NumeroPaso,
  Pildora,
  Resaltado,
  TarjetaContenido,
  Titular,
} from '@/components/contenido';
import CalBooking from '@/components/CalBooking';
import LeadCaptureForm from '@/components/forms/LeadCaptureForm';
import { siteContent, type SessionStatus } from '@/content/site';
import { formatGuidePrice } from '@/lib/guidePayments';
import { brandColors, contenidoColors, contenidoTokens } from '@/theme/tokens';

export default function SessionSalesPage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { sesion } = siteContent;

  const [isOpenByDateOrPreview, setIsOpenByDateOrPreview] = useState(false);
  const [isDevPreview, setIsDevPreview] = useState(false);

  useEffect(() => {
    const openTimestamp = Date.parse(sesion.openAtIso);
    const hasReachedOpenDate =
      !Number.isNaN(openTimestamp) && Date.now() >= openTimestamp;
    const isPreviewCal =
      process.env.NODE_ENV === 'development' &&
      new URLSearchParams(window.location.search).get('preview') === 'cal';

    if (hasReachedOpenDate || isPreviewCal) {
      setIsOpenByDateOrPreview(true);
      setIsDevPreview(isPreviewCal && !hasReachedOpenDate);
    }
  }, [sesion.openAtIso]);

  const estado: SessionStatus =
    sesion.estado === 'sold_out'
      ? 'sold_out'
      : sesion.estado === 'open' || isOpenByDateOrPreview
        ? 'open'
        : 'waitlist';

  const secondaryTextColor = isDark
    ? contenidoTokens.derived.textoSecundarioOscuro
    : contenidoColors.grisTexto;
  const dividerColor = isDark
    ? contenidoTokens.derived.bordeOscuroSutil
    : contenidoColors.borde;
  const accentColor = isDark ? brandColors.secondary : brandColors.primary;
  const primaryTextColor = isDark ? brandColors.white : contenidoColors.tinta;

  const formattedPrice = formatGuidePrice(sesion.precio, sesion.moneda);
  const heroEyebrow = sesion.hero.eyebrowByStatus[estado];
  const heroCtaLabel = sesion.hero.ctaByStatus[estado];

  return (
    <Box
      sx={{
        bgcolor: isDark ? contenidoColors.tinta : brandColors.white,
        color: primaryTextColor,
      }}
    >
      {isDevPreview && (
        <Box
          sx={{
            bgcolor: isDark
              ? contenidoColors.azulNoche
              : alpha(brandColors.primary, 0.08),
            borderBottom: `1px solid ${dividerColor}`,
            py: 1,
            px: 2,
            textAlign: 'center',
          }}
        >
          <Typography
            variant="caption"
            sx={{
              fontFamily: contenidoTokens.fonts.mono,
              color: accentColor,
              fontWeight: 600,
              fontSize: '0.78125rem',
            }}
          >
            {sesion.action.open.previewDevNotice}
          </Typography>
        </Box>
      )}
      {/* 1. HERO (con cuadrícula y foto personal) */}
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
              data-testid="sesion-hero"
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: '1.25fr 0.75fr' },
                gap: { xs: 3, md: 6 },
                alignItems: 'center',
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <Etiqueta texto={heroEyebrow} />

                <Titular
                  texto={sesion.hero.titleBefore}
                  nivel="hero"
                  component="h1"
                  sx={{
                    mt: { xs: 1.5, md: 2 },
                    fontSize: {
                      xs: 'clamp(2.5rem, 11vw, 3.5rem)',
                      sm: 'clamp(3rem, 7.6vw, 4.5rem)',
                      md: 'clamp(3.25rem, 5.8vw, 5.75rem)',
                    },
                  }}
                >
                  <Box component="br" />
                  <Box component="span" sx={{ whiteSpace: { md: 'nowrap' } }}>
                    {sesion.hero.titleSecondLineBefore}{' '}
                    <Resaltado texto={sesion.hero.titleHighlight} />
                  </Box>
                </Titular>

                <Typography
                  sx={{
                    fontSize: { xs: '0.96875rem', md: '1.25rem' },
                    lineHeight: { xs: 1.48, md: 1.5 },
                    color: secondaryTextColor,
                    mt: { xs: 1.5, md: 2.25 },
                    maxWidth: 560,
                  }}
                >
                  {sesion.hero.lead}
                </Typography>

                <Box sx={{ mt: { xs: 2, md: 2.75 } }}>
                  <Typography
                    component="p"
                    sx={{
                      fontFamily: contenidoTokens.fonts.display,
                      fontSize: { xs: '2.25rem', md: '2.75rem' },
                      lineHeight: 1.05,
                      letterSpacing: '0.01em',
                      color: accentColor,
                    }}
                  >
                    {formattedPrice}
                  </Typography>
                  <Typography
                    sx={{
                      mt: 0.75,
                      fontSize: { xs: '0.9375rem', md: '1rem' },
                      lineHeight: 1.45,
                      fontWeight: 600,
                      color: primaryTextColor,
                      maxWidth: 520,
                    }}
                  >
                    {sesion.hero.priceLine}
                  </Typography>
                </Box>

                <Stack
                  direction="row"
                  flexWrap="wrap"
                  useFlexGap
                  spacing={1}
                  sx={{ mt: { xs: 1.75, md: 2 } }}
                >
                  {sesion.hero.pills.map((pill) => (
                    <Pildora key={pill} texto={pill} variante="gris" />
                  ))}
                </Stack>

                <Box
                  sx={{ mt: { xs: 2.25, md: 3 } }}
                  data-testid="sesion-hero-cta"
                >
                  <Button
                    component="a"
                    href="#accion-sesion"
                    sx={{
                      bgcolor: brandColors.primary,
                      color: contenidoTokens.derived.superficieClara,
                      fontWeight: 800,
                      fontSize: { xs: '1rem', md: '1.0625rem' },
                      px: 3.25,
                      py: { xs: 1.4, md: 1.75 },
                      borderRadius: `${contenidoTokens.radii.boton}px`,
                      width: { xs: '100%', sm: 'auto' },
                      minWidth: { sm: 240 },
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
                    {heroCtaLabel}
                    <Box
                      component="span"
                      aria-hidden="true"
                      sx={{ color: brandColors.secondary, ml: 1, fontWeight: 800 }}
                    >
                      →
                    </Box>
                  </Button>

                  {estado === 'open' && (
                    <Typography
                      variant="caption"
                      sx={{
                        display: 'block',
                        mt: 1.5,
                        color: secondaryTextColor,
                        fontSize: '0.84375rem',
                        lineHeight: 1.5,
                        maxWidth: 460,
                      }}
                    >
                      {sesion.action.policyNote}
                    </Typography>
                  )}
                </Box>
              </Box>

              <Box
                sx={{
                  minWidth: 0,
                  maxWidth: { xs: '100%', sm: 400, md: '100%' },
                  width: '100%',
                  mx: 'auto',
                }}
              >
                <Box
                  component="img"
                  src={sesion.hero.photo}
                  alt={sesion.hero.photoAlt}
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
                <TarjetaContenido
                  sx={{
                    mt: 1.5,
                    p: { xs: 1.75, md: 2 },
                  }}
                >
                  <Etiqueta
                    texto={sesion.hero.photoCaptionEyebrow}
                    tamano="chica"
                  />
                  <Typography
                    sx={{
                      mt: 0.5,
                      fontSize: { xs: '0.9375rem', md: '1rem' },
                      fontWeight: 700,
                      lineHeight: 1.35,
                      color: primaryTextColor,
                    }}
                  >
                    {sesion.hero.photoCaptionText}
                  </Typography>
                </TarjetaContenido>
              </Box>
            </Box>
          </Fade>
        </Container>
      </FondoCuadricula>

      {/* 2. PROBLEMA + FRASE RESALTADA + QUÉ INCLUYE (4 PIEZAS) */}
      <Box
        component="section"
        sx={{
          py: { xs: 4, md: 8.5 },
          borderTop: `1px solid ${dividerColor}`,
        }}
      >
        <Container maxWidth="lg">
          <Etiqueta texto={sesion.problem.eyebrow} />
          <Titular
            texto={sesion.problem.titleText}
            acento={sesion.problem.titleAccent}
            sx={{ mt: { xs: 1.75, md: 2 } }}
          />
          <Typography
            sx={{
              fontSize: { xs: '0.96875rem', md: '1.1875rem' },
              lineHeight: 1.5,
              color: secondaryTextColor,
              mt: 1.25,
              maxWidth: 640,
            }}
          >
            {sesion.problem.description}
          </Typography>

          <BloqueOscuro
            etiqueta={sesion.problem.highlightEyebrow}
            sx={{ mt: { xs: 2.5, md: 3.5 } }}
          >
            <Typography
              sx={{
                fontSize: { xs: '1.0625rem', md: '1.3125rem' },
                fontWeight: 700,
                lineHeight: 1.4,
                color: contenidoTokens.derived.superficieClara,
                maxWidth: 720,
              }}
            >
              {sesion.problem.highlightQuote}
            </Typography>
            <Typography
              sx={{
                mt: 1.25,
                fontSize: { xs: '0.875rem', md: '0.96875rem' },
                lineHeight: 1.55,
                color: contenidoTokens.derived.textoSecundarioOscuro,
                maxWidth: 640,
              }}
            >
              {sesion.problem.highlightNote}
            </Typography>
          </BloqueOscuro>

          <Box sx={{ mt: { xs: 4, md: 5.5 } }}>
            <Etiqueta texto={sesion.included.eyebrow} tamano="chica" />
            <Titular
              texto={sesion.included.titleText}
              acento={sesion.included.titleAccent}
              sx={{ mt: { xs: 1.5, md: 1.75 } }}
            />
            <Typography
              sx={{
                fontSize: { xs: '0.96875rem', md: '1.125rem' },
                lineHeight: 1.5,
                color: secondaryTextColor,
                mt: 1.25,
                maxWidth: 640,
              }}
            >
              {sesion.included.description}
            </Typography>
          </Box>

          <Grid
            container
            spacing={{ xs: 2, md: 2.5 }}
            sx={{ mt: { xs: 1.5, md: 2.25 } }}
          >
            {sesion.included.items.map((item) => (
              <Grid item xs={12} md={6} key={item.number}>
                <TarjetaContenido
                  sx={{
                    height: '100%',
                    p: { xs: 2, md: 2.75 },
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: { xs: 1.75, md: 2.25 },
                  }}
                >
                  <NumeroPaso
                    numero={item.number}
                    variante={item.number % 2 === 1 ? 'azul' : 'tinta'}
                  />
                  <Box sx={{ minWidth: 0 }}>
                    <Typography
                      component="h3"
                      sx={{
                        fontSize: { xs: '1.0625rem', md: '1.1875rem' },
                        fontWeight: 800,
                        lineHeight: 1.25,
                        color: primaryTextColor,
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      sx={{
                        mt: 0.75,
                        fontSize: { xs: '0.9375rem', md: '0.96875rem' },
                        lineHeight: 1.55,
                        color: secondaryTextColor,
                      }}
                    >
                      {item.description}
                    </Typography>
                  </Box>
                </TarjetaContenido>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 3. ACCIÓN PRINCIPAL SEGÚN ESTADO (waitlist | open | sold_out) */}
      <Box
        id="accion-sesion"
        component="section"
        data-testid="sesion-action-section"
        sx={{
          borderTop: `1px solid ${dividerColor}`,
          scrollMarginTop: '88px',
        }}
      >
        <FondoCuadricula
          sx={{
            py: { xs: 4, md: 8.5 },
          }}
        >
          <Container maxWidth="lg">
          {estado === 'waitlist' && (
            <>
              <Etiqueta texto={sesion.action.waitlist.eyebrow} />
              <Titular
                texto={sesion.action.waitlist.titleText}
                acento={sesion.action.waitlist.titleAccent}
                sx={{ mt: { xs: 1.75, md: 2 } }}
              />
              <Typography
                sx={{
                  fontSize: { xs: '0.96875rem', md: '1.1875rem' },
                  lineHeight: 1.55,
                  color: secondaryTextColor,
                  mt: 1.25,
                  maxWidth: 680,
                }}
              >
                {sesion.action.waitlist.subtitle}
              </Typography>
              <Typography
                sx={{
                  mt: 1.5,
                  fontFamily: contenidoTokens.fonts.mono,
                  fontSize: { xs: '0.8125rem', md: '0.875rem' },
                  fontWeight: 600,
                  color: accentColor,
                }}
              >
                {sesion.hero.priceLine}
              </Typography>

              <TarjetaContenido
                variante="destacada"
                sx={{
                  maxWidth: 680,
                  mt: { xs: 2.5, md: 3.5 },
                  p: { xs: 2.5, sm: 3.5, md: 4 },
                }}
              >
                <LeadCaptureForm
                  source={sesion.waitlistSource}
                  buttonLabel={sesion.action.waitlist.buttonLabel}
                  successMessage={sesion.action.waitlist.successMessage}
                  disclaimer={sesion.action.waitlist.disclaimer}
                  ariaLabel={sesion.action.waitlist.formAriaLabel}
                />
              </TarjetaContenido>

              <Typography
                variant="caption"
                sx={{
                  display: 'block',
                  mt: 1.75,
                  color: secondaryTextColor,
                  fontSize: '0.84375rem',
                  lineHeight: 1.5,
                  maxWidth: 680,
                }}
              >
                {sesion.action.policyNote}
              </Typography>
            </>
          )}

          {estado === 'open' && (
            <>
              <Etiqueta texto={sesion.action.open.eyebrow} />
              <Titular
                texto={sesion.action.open.titleText}
                acento={sesion.action.open.titleAccent}
                sx={{ mt: { xs: 1.75, md: 2 } }}
              />
              <Typography
                sx={{
                  fontSize: { xs: '0.96875rem', md: '1.1875rem' },
                  lineHeight: 1.5,
                  color: secondaryTextColor,
                  mt: 1.25,
                  maxWidth: 660,
                }}
              >
                {sesion.action.open.description}
              </Typography>

              <TarjetaContenido
                variante="consejo"
                sx={{
                  mt: { xs: 2.5, md: 3 },
                  p: { xs: 2, md: 2.5 },
                }}
              >
                <Typography
                  sx={{
                    fontSize: { xs: '0.9375rem', md: '1rem' },
                    fontWeight: 600,
                    lineHeight: 1.5,
                    color: primaryTextColor,
                  }}
                >
                  {sesion.action.policyNote}
                </Typography>
              </TarjetaContenido>

              <TarjetaContenido
                sx={{
                  mt: 2.5,
                  p: { xs: 1, sm: 1.5, md: 2 },
                  overflow: 'hidden',
                }}
              >
                <CalBooking calLink={sesion.calLink} />
              </TarjetaContenido>
            </>
          )}

          {estado === 'sold_out' && (
            <>
              <Etiqueta texto={sesion.action.soldOut.eyebrow} />
              <Titular
                texto={sesion.action.soldOut.titleText}
                acento={sesion.action.soldOut.titleAccent}
                sx={{ mt: { xs: 1.75, md: 2 } }}
              />

              <TarjetaContenido
                variante="alerta"
                sx={{
                  maxWidth: 680,
                  mt: { xs: 2.5, md: 3 },
                  p: { xs: 2.25, md: 3 },
                }}
              >
                <Typography
                  sx={{
                    fontSize: { xs: '1rem', md: '1.125rem' },
                    fontWeight: 700,
                    lineHeight: 1.5,
                    color: primaryTextColor,
                  }}
                >
                  {sesion.action.soldOut.alertMessage}
                </Typography>
              </TarjetaContenido>

              <TarjetaContenido
                variante="normal"
                sx={{
                  maxWidth: 680,
                  mt: 2.5,
                  p: { xs: 2.5, sm: 3.5, md: 4 },
                }}
              >
                <LeadCaptureForm
                  source={sesion.waitlistSource}
                  buttonLabel={sesion.action.soldOut.buttonLabel}
                  successMessage={sesion.action.soldOut.successMessage}
                  disclaimer={sesion.action.soldOut.disclaimer}
                  ariaLabel={sesion.action.soldOut.formAriaLabel}
                />
              </TarjetaContenido>
            </>
          )}
          </Container>
        </FondoCuadricula>
      </Box>

      {/* 4. ¿ES PARA TI? (comparativa de 2 columnas) */}
      <Box
        component="section"
        sx={{
          py: { xs: 4, md: 8.5 },
          borderTop: `1px solid ${dividerColor}`,
        }}
      >
        <Container maxWidth="lg">
          <Etiqueta texto={sesion.fit.eyebrow} />
          <Titular
            texto={sesion.fit.titleText}
            acento={sesion.fit.titleAccent}
            sx={{ mt: { xs: 1.75, md: 2 } }}
          />
          <Typography
            sx={{
              fontSize: { xs: '0.96875rem', md: '1.1875rem' },
              lineHeight: 1.5,
              color: secondaryTextColor,
              mt: 1.25,
              maxWidth: 640,
            }}
          >
            {sesion.fit.description}
          </Typography>

          <Grid
            container
            spacing={{ xs: 2, md: 2.5 }}
            sx={{ mt: { xs: 2, md: 3 } }}
          >
            <Grid item xs={12} md={6}>
              <TarjetaContenido
                variante="destacada"
                sx={{ height: '100%', p: { xs: 2.5, md: 3 } }}
              >
                <Typography
                  component="h3"
                  sx={{
                    fontWeight: 800,
                    fontSize: '0.9375rem',
                    mb: 2,
                    color: accentColor,
                  }}
                >
                  {sesion.fit.yesLabel}
                </Typography>
                <Stack spacing={1.5}>
                  {sesion.fit.yesItems.map((item) => (
                    <Stack
                      key={item}
                      direction="row"
                      spacing={1.25}
                      alignItems="flex-start"
                    >
                      <CheckCircleOutlineRoundedIcon
                        fontSize="small"
                        aria-hidden="true"
                        sx={{ color: accentColor, mt: 0.25, flexShrink: 0 }}
                      />
                      <Typography
                        sx={{
                          fontSize: { xs: '0.9375rem', md: '1rem' },
                          lineHeight: 1.55,
                          color: primaryTextColor,
                        }}
                      >
                        {item}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </TarjetaContenido>
            </Grid>

            <Grid item xs={12} md={6}>
              <TarjetaContenido
                variante="normal"
                sx={{ height: '100%', p: { xs: 2.5, md: 3 } }}
              >
                <Typography
                  component="h3"
                  sx={{
                    fontWeight: 800,
                    fontSize: '0.9375rem',
                    mb: 2,
                    color: secondaryTextColor,
                  }}
                >
                  {sesion.fit.noLabel}
                </Typography>
                <Stack spacing={1.5}>
                  {sesion.fit.noItems.map((item) => (
                    <Stack
                      key={item}
                      direction="row"
                      spacing={1.25}
                      alignItems="flex-start"
                    >
                      <HighlightOffRoundedIcon
                        fontSize="small"
                        aria-hidden="true"
                        sx={{
                          color: secondaryTextColor,
                          mt: 0.25,
                          flexShrink: 0,
                        }}
                      />
                      <Typography
                        sx={{
                          fontSize: { xs: '0.9375rem', md: '1rem' },
                          lineHeight: 1.55,
                          color: primaryTextColor,
                        }}
                      >
                        {item}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </TarjetaContenido>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* 5. PREGUNTAS FRECUENTES */}
      <Box
        component="section"
        data-testid="sesion-faq-section"
        sx={{
          py: { xs: 4, md: 8.5 },
          borderTop: `1px solid ${dividerColor}`,
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '5fr 7fr' },
              gridTemplateRows: { md: 'auto 1fr' },
              gridTemplateAreas: {
                xs: "'header' 'list' 'help'",
                md: "'header list' 'help list'",
              },
              columnGap: { xs: 0, md: 6 },
              rowGap: { xs: 3, md: 3.5 },
              alignItems: 'start',
            }}
          >
            <Box sx={{ gridArea: 'header', minWidth: 0 }}>
              <Etiqueta texto={sesion.faq.eyebrow} />
              <Titular
                texto={sesion.faq.titleText}
                acento={sesion.faq.titleAccent}
                sx={{ mt: { xs: 1.75, md: 2 } }}
              />
              <Typography
                sx={{
                  fontSize: { xs: '0.96875rem', md: '1.1875rem' },
                  lineHeight: 1.5,
                  color: secondaryTextColor,
                  mt: 1.25,
                  maxWidth: 420,
                }}
              >
                {sesion.faq.description}
              </Typography>
            </Box>

            <Box sx={{ gridArea: 'list', minWidth: 0 }}>
              <Stack spacing={1.75}>
                {sesion.faq.items.map((item, index) => {
                  const panelId = `sesion-faq-panel-${index}`;
                  const headerId = `sesion-faq-header-${index}`;
                  const itemNumber = String(index + 1).padStart(2, '0');

                  return (
                    <Accordion
                      key={item.question}
                      defaultExpanded={index === 0}
                      disableGutters
                      elevation={0}
                      slotProps={{ heading: { component: 'h3' } }}
                      sx={{
                        bgcolor: isDark
                          ? contenidoColors.oscuro
                          : contenidoTokens.derived.superficieClara,
                        backgroundImage: 'none',
                        border: `1px solid ${dividerColor}`,
                        borderRadius: `${contenidoTokens.radii.tarjeta}px`,
                        overflow: 'hidden',
                        transition: 'border-color 0.2s ease',
                        '&::before': { display: 'none' },
                        '&:hover, &.Mui-expanded': {
                          borderColor: accentColor,
                        },
                      }}
                    >
                      <AccordionSummary
                        expandIcon={
                          <Box
                            aria-hidden="true"
                            sx={{
                              width: 34,
                              height: 34,
                              borderRadius: '50%',
                              border: `1px solid ${dividerColor}`,
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: accentColor,
                              flexShrink: 0,
                            }}
                          >
                            <ExpandMoreIcon fontSize="small" />
                          </Box>
                        }
                        aria-controls={panelId}
                        id={headerId}
                        sx={{
                          px: { xs: 2.25, sm: 3, md: 3.5 },
                          py: { xs: 1.35, md: 1.85 },
                        }}
                      >
                        <Stack
                          direction="row"
                          spacing={1.75}
                          alignItems="center"
                          sx={{ pr: 1.5, minWidth: 0 }}
                        >
                          <Typography
                            component="span"
                            aria-hidden="true"
                            sx={{
                              fontFamily: contenidoTokens.fonts.mono,
                              fontSize: '0.8125rem',
                              fontWeight: 700,
                              color: accentColor,
                              minWidth: 26,
                              flexShrink: 0,
                            }}
                          >
                            {itemNumber}
                          </Typography>
                          <Typography
                            sx={{
                              fontWeight: 700,
                              fontSize: { xs: '1.03125rem', md: '1.15rem' },
                              lineHeight: 1.35,
                              color: primaryTextColor,
                            }}
                          >
                            {item.question}
                          </Typography>
                        </Stack>
                      </AccordionSummary>
                      <AccordionDetails
                        id={panelId}
                        sx={{
                          px: { xs: 2.25, sm: 3, md: 3.5 },
                          pl: { xs: 2.25, sm: '66px', md: '70px' },
                          pt: 0,
                          pb: { xs: 2.5, md: 3 },
                        }}
                      >
                        <Typography
                          sx={{
                            color: secondaryTextColor,
                            fontSize: { xs: '0.96875rem', md: '1.03125rem' },
                            lineHeight: 1.7,
                          }}
                        >
                          {item.answer}
                        </Typography>
                      </AccordionDetails>
                    </Accordion>
                  );
                })}
              </Stack>
            </Box>

            <Box sx={{ gridArea: 'help', minWidth: 0, alignSelf: 'start' }}>
              <BloqueOscuro etiqueta={sesion.faq.helpEyebrow}>
                <Typography
                  sx={{
                    fontSize: { xs: '0.96875rem', md: '1.03125rem' },
                    lineHeight: 1.55,
                    color: contenidoTokens.derived.textoSecundarioOscuro,
                  }}
                >
                  {sesion.faq.helpText}
                </Typography>

                <Button
                  component="a"
                  href={sesion.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outlined"
                  fullWidth
                  sx={{
                    mt: 2.25,
                    py: 1.25,
                    px: 2.5,
                    borderRadius: `${contenidoTokens.radii.boton}px`,
                    borderColor: brandColors.secondary,
                    color: brandColors.secondary,
                    fontWeight: 800,
                    fontSize: '0.9375rem',
                    textTransform: 'none',
                    '&:hover': {
                      borderColor: brandColors.secondary,
                      bgcolor: alpha(brandColors.secondary, 0.12),
                    },
                    '&:focus-visible': {
                      outline: `2px solid ${brandColors.secondary}`,
                      outlineOffset: 2,
                    },
                  }}
                >
                  {sesion.faq.helpCtaLabel}
                  <Box component="span" aria-hidden="true" sx={{ ml: 1 }}>
                    →
                  </Box>
                </Button>
              </BloqueOscuro>
            </Box>
          </Box>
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
            texto={sesion.closing.titleTextByStatus[estado]}
            acento={sesion.closing.titleAccentByStatus[estado]}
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
            {sesion.closing.descriptionByStatus[estado]}
          </Typography>

          <Box sx={{ mt: { xs: 2.5, md: 3.5 } }}>
            <Typography
              component="p"
              sx={{
                fontFamily: contenidoTokens.fonts.display,
                fontSize: { xs: '2.25rem', md: '2.75rem' },
                lineHeight: 1.05,
                letterSpacing: '0.01em',
                color: brandColors.secondary,
                mb: 2,
              }}
            >
              {formattedPrice}
            </Typography>

            <Button
              component="a"
              href="#accion-sesion"
              sx={{
                bgcolor: contenidoColors.tinta,
                color: contenidoTokens.derived.superficieClara,
                fontWeight: 800,
                fontSize: { xs: '1rem', md: '1.0625rem' },
                px: 3.25,
                py: { xs: 1.4, md: 1.75 },
                borderRadius: `${contenidoTokens.radii.boton}px`,
                width: { xs: '100%', sm: 'auto' },
                minWidth: { sm: 240 },
                boxShadow: 'none',
                textTransform: 'none',
                justifyContent: 'center',
                '&:hover': {
                  bgcolor: contenidoColors.oscuro,
                  boxShadow: 'none',
                },
                '&:focus-visible': {
                  outline: `2px solid ${brandColors.secondary}`,
                  outlineOffset: 2,
                },
              }}
            >
              {heroCtaLabel}
              <Box
                component="span"
                aria-hidden="true"
                sx={{ color: brandColors.secondary, ml: 1, fontWeight: 800 }}
              >
                →
              </Box>
            </Button>

            <Typography
              variant="caption"
              sx={{
                display: 'block',
                mt: 1.5,
                color: alpha(brandColors.white, 0.86),
                fontSize: '0.84375rem',
                lineHeight: 1.5,
                maxWidth: 460,
              }}
            >
              {sesion.action.policyNote}
            </Typography>
          </Box>

          <Box sx={{ mt: 3 }}>
            <Link
              component={NextLink}
              href={sesion.closing.termsHref}
              sx={{
                color: alpha(brandColors.white, 0.82),
                fontSize: '0.84375rem',
                textDecoration: 'underline',
                '&:hover': {
                  color: contenidoTokens.derived.superficieClara,
                },
              }}
            >
              {sesion.closing.termsLabel}
            </Link>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
