'use client';

import NextLink from 'next/link';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Container,
  Fade,
  Grid,
  Link,
  Stack,
  Typography,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import { alpha, useTheme } from '@mui/material/styles';
import GuidePaymentButtons from '@/components/GuidePaymentButtons';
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
import { siteContent } from '@/content/site';
import { isStripeTestUrl } from '@/lib/guidePayments';
import { brandColors, contenidoColors, contenidoTokens } from '@/theme/tokens';

function renderVideoContent(
  rawUrl: string,
  title: string,
  durationLabel: string,
  placeholderTitle: string,
  placeholderSubtitle: string
) {
  const url = rawUrl.trim();
  const isDirectFile = /\.(mp4|webm|mov)(\?.*)?$/i.test(url);

  if (url && isDirectFile) {
    return (
      <Box
        component="video"
        src={url}
        controls
        playsInline
        preload="metadata"
        sx={{
          width: '100%',
          height: '100%',
          display: 'block',
          objectFit: 'cover',
          bgcolor: contenidoColors.tinta,
        }}
      />
    );
  }

  if (url) {
    return (
      <Box
        component="iframe"
        src={url}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        sx={{
          width: '100%',
          height: '100%',
          border: 0,
          display: 'block',
        }}
      />
    );
  }

  return (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        p: { xs: 1.5, sm: 4, md: 5 },
        bgcolor: contenidoColors.tinta,
        color: contenidoTokens.derived.superficieClara,
      }}
    >
      <Pildora texto={durationLabel} variante="azul" />

      <Box
        data-testid="guia-video-play-badge"
        aria-hidden="true"
        sx={{
          width: { xs: 42, sm: 64 },
          height: { xs: 42, sm: 64 },
          aspectRatio: '1 / 1',
          flexShrink: 0,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: brandColors.primary,
          border: `2px solid ${brandColors.secondary}`,
          color: brandColors.secondary,
          mt: { xs: 1, sm: 2.25 },
        }}
      >
        <PlayArrowRoundedIcon sx={{ fontSize: { xs: 24, sm: 36 } }} />
      </Box>

      <Typography
        component="p"
        sx={{
          fontSize: { xs: '0.9375rem', sm: '1.25rem' },
          fontWeight: 800,
          lineHeight: 1.25,
          color: contenidoTokens.derived.superficieClara,
          mt: { xs: 1, sm: 2 },
          maxWidth: 460,
        }}
      >
        {placeholderTitle}
      </Typography>

      <Typography
        sx={{
          fontSize: { xs: '0.78125rem', sm: '0.96875rem' },
          lineHeight: 1.4,
          color: contenidoTokens.derived.textoSecundarioOscuro,
          mt: { xs: 0.5, sm: 0.75 },
          maxWidth: 480,
        }}
      >
        {placeholderSubtitle}
      </Typography>
    </Box>
  );
}

export default function GuideSalesPage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { guia, social } = siteContent;

  const secondaryTextColor = isDark
    ? contenidoTokens.derived.textoSecundarioOscuro
    : contenidoColors.grisTexto;
  const dividerColor = isDark
    ? contenidoTokens.derived.bordeOscuroSutil
    : contenidoColors.borde;
  const accentColor = isDark ? brandColors.secondary : brandColors.primary;
  const showTestNotice =
    process.env.NODE_ENV !== 'production' && isStripeTestUrl(guia.pagos.stripe.url);

  if (!guia.visible) {
    return (
      <Box
        sx={{
          minHeight: '65vh',
          display: 'flex',
          alignItems: 'center',
          py: { xs: 8, md: 12 },
          bgcolor: isDark ? contenidoColors.tinta : brandColors.white,
          color: isDark ? brandColors.white : contenidoColors.tinta,
        }}
      >
        <Container maxWidth="sm">
          <Fade in timeout={250}>
            <TarjetaContenido sx={{ p: { xs: 3.5, md: 5 }, textAlign: 'center' }}>
              <Typography
                sx={{
                  fontSize: { xs: '1.0625rem', md: '1.25rem' },
                  lineHeight: 1.6,
                  color: isDark ? brandColors.white : contenidoColors.tinta,
                }}
              >
                {guia.hiddenState.beforeLink}
                <Link
                  href={social.instagram}
                  sx={{ fontWeight: 700, color: accentColor }}
                >
                  {guia.hiddenState.linkLabel}
                </Link>
                {guia.hiddenState.afterLink}
              </Typography>
            </TarjetaContenido>
          </Fade>
        </Container>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        bgcolor: isDark ? contenidoColors.tinta : brandColors.white,
        color: isDark ? brandColors.white : contenidoColors.tinta,
      }}
    >
      {showTestNotice && (
        <Box
          sx={{
            bgcolor: isDark ? contenidoColors.azulNoche : alpha(brandColors.primary, 0.08),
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
            {guia.testModeNotice}
          </Typography>
        </Box>
      )}

      {/* 1. HERO (con cuadrícula, portada 3D del producto y sin foto personal) */}
      <FondoCuadricula
        component="section"
        sx={{
          pt: { xs: 2.5, sm: 4, md: 5 },
          pb: { xs: 4, sm: 6, md: 8.5 },
          overflowX: 'clip',
        }}
      >
        <Container maxWidth="lg">
          <Fade in timeout={250}>
            <Box
              data-testid="guia-hero"
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: '1.1fr 0.9fr' },
                gap: { xs: 3, md: 6 },
                alignItems: 'center',
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <Etiqueta texto={guia.hero.eyebrow} />

                <Titular
                  texto={guia.hero.titleBefore}
                  nivel="hero"
                  component="h1"
                  sx={{
                    mt: { xs: 1.5, md: 2 },
                    fontSize: 'clamp(2.2rem, 5vw, 4.35rem)',
                  }}
                >
                  {' '}
                  <Resaltado texto={guia.hero.titleHighlight} conPunto />{' '}
                  {guia.hero.titleAfter}
                </Titular>

                <Typography
                  sx={{
                    fontSize: { xs: '0.96875rem', md: '1.1875rem' },
                    lineHeight: { xs: 1.48, md: 1.5 },
                    color: secondaryTextColor,
                    mt: { xs: 1.5, md: 2.25 },
                    maxWidth: 560,
                  }}
                >
                  {guia.header.subtitle}
                </Typography>

                <Box
                  sx={{ mt: { xs: 2, md: 3 } }}
                  data-testid="guia-hero-cta"
                >
                  <GuidePaymentButtons align="left" />
                </Box>
              </Box>

              <Box sx={{ minWidth: 0 }}>
                <Box
                  component="img"
                  src={guia.coverImage}
                  alt={guia.coverAlt}
                  sx={{
                    width: '100%',
                    maxWidth: { xs: 280, sm: 360, md: 440 },
                    height: 'auto',
                    mx: 'auto',
                    display: 'block',
                  }}
                />
              </Box>
            </Box>
          </Fade>
        </Container>
      </FondoCuadricula>

      {/* 2. PROBLEMA + LO QUE TE LLEVAS */}
      <Box
        component="section"
        sx={{
          py: { xs: 4, md: 8.5 },
          borderTop: `1px solid ${dividerColor}`,
        }}
      >
        <Container maxWidth="lg">
          <Etiqueta texto={guia.problemEditorial.eyebrow} />
          <Titular
            texto={guia.problemEditorial.titleText}
            acento={guia.problemEditorial.titleAccent}
            sx={{ mt: { xs: 1.5, md: 1.75 } }}
          />
          <Typography
            sx={{
              fontSize: { xs: '0.96875rem', md: '1.125rem' },
              lineHeight: 1.55,
              color: secondaryTextColor,
              mt: 1.25,
              maxWidth: 640,
            }}
          >
            {guia.problem.description}
          </Typography>

          <Box sx={{ mt: { xs: 3.5, md: 4.5 } }}>
            <Etiqueta texto={guia.includedEditorial.eyebrow} tamano="chica" />
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
              gap: { xs: 2, md: 2.5 },
              mt: { xs: 2.5, md: 3 },
            }}
          >
            {guia.includedEditorial.cards.map((card) => (
              <TarjetaContenido
                key={card.number}
                sx={{
                  height: '100%',
                  p: { xs: 2.25, md: 3 },
                }}
              >
                <Etiqueta texto={card.number} tamano="chica" />
                <Typography
                  component="h3"
                  sx={{
                    mt: 1.25,
                    fontSize: { xs: '1.125rem', md: '1.25rem' },
                    fontWeight: 800,
                    lineHeight: 1.25,
                    color: isDark ? brandColors.white : contenidoColors.tinta,
                  }}
                >
                  {card.title}
                </Typography>
                <Typography
                  sx={{
                    mt: 1,
                    fontSize: { xs: '0.9375rem', md: '0.96875rem' },
                    lineHeight: 1.55,
                    color: secondaryTextColor,
                  }}
                >
                  {card.description}
                </Typography>
              </TarjetaContenido>
            ))}
          </Box>

          <BloqueOscuro
            etiqueta={guia.includedEditorial.highlightEyebrow}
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
              {guia.includedEditorial.highlightText}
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
              {guia.included.formatNote}
            </Typography>
          </BloqueOscuro>
        </Container>
      </Box>

      {/* 4. POR DENTRO DE LA GUÍA + LOS 5 PASOS (con cuadrícula) */}
      <FondoCuadricula
        component="section"
        sx={{
          py: { xs: 4.5, md: 8.5 },
          borderTop: `1px solid ${dividerColor}`,
        }}
      >
        <Container maxWidth="lg">
          <Etiqueta texto={guia.preview.eyebrow} />
          <Titular
            texto={guia.preview.titleText}
            acento={guia.preview.titleAccent}
            sx={{ mt: { xs: 1.5, md: 1.75 } }}
          />
          <Typography
            sx={{
              fontSize: { xs: '0.96875rem', md: '1.125rem' },
              lineHeight: 1.55,
              color: secondaryTextColor,
              mt: 1.25,
              maxWidth: 660,
            }}
          >
            {guia.preview.description}
          </Typography>

          <TarjetaContenido
            sx={{
              p: { xs: 1.25, sm: 2 },
              mt: { xs: 2.5, md: 3.5 },
            }}
          >
            <Box
              component="img"
              src={guia.preview.image}
              alt={guia.preview.imageAlt}
              sx={{
                width: '100%',
                height: 'auto',
                display: 'block',
                borderRadius: `${contenidoTokens.radii.burbuja}px`,
              }}
            />
          </TarjetaContenido>

          <Stack
            direction="row"
            flexWrap="wrap"
            useFlexGap
            spacing={1}
            sx={{ mt: { xs: 2, md: 2.5 } }}
          >
            {guia.preview.pills.map((pill) => (
              <Pildora key={pill} texto={pill} variante="gris" />
            ))}
          </Stack>

          <Grid
            container
            spacing={{ xs: 1.75, md: 2.25 }}
            sx={{ mt: { xs: 2, md: 3 } }}
          >
            {guia.preview.steps.map((step) => (
              <Grid item xs={12} sm={6} md={4} key={step.number}>
                <TarjetaContenido
                  sx={{
                    height: '100%',
                    p: { xs: 2, md: 2.5 },
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                  }}
                >
                  <NumeroPaso
                    numero={step.number}
                    variante={step.number % 2 === 1 ? 'azul' : 'tinta'}
                  />
                  <Typography
                    component="h3"
                    sx={{
                      fontSize: { xs: '1rem', md: '1.0625rem' },
                      fontWeight: 800,
                      lineHeight: 1.3,
                      color: isDark ? brandColors.white : contenidoColors.tinta,
                    }}
                  >
                    {step.title}
                  </Typography>
                </TarjetaContenido>
              </Grid>
            ))}
          </Grid>
        </Container>
      </FondoCuadricula>

      {/* 5. PREGUNTAS FRECUENTES */}
      <Box
        component="section"
        sx={{
          py: { xs: 4, md: 8 },
          borderTop: `1px solid ${dividerColor}`,
        }}
      >
        <Container maxWidth="lg">
          <Etiqueta texto={guia.faqEditorial.eyebrow} />
          <Titular
            texto={guia.faqEditorial.titleText}
            acento={guia.faqEditorial.titleAccent}
            sx={{ mt: { xs: 1.5, md: 1.75 } }}
          />

          <Stack
            spacing={1.5}
            sx={{ mt: { xs: 2.5, md: 3.5 }, maxWidth: 820 }}
          >
            {guia.faq.items.map((item, index) => {
              const panelId = `guia-faq-panel-${index}`;
              const headerId = `guia-faq-header-${index}`;

              return (
                <Accordion
                  key={item.question}
                  disableGutters
                  elevation={0}
                  slotProps={{ heading: { component: 'h3' } }}
                  sx={{
                    bgcolor: isDark
                      ? contenidoColors.oscuro
                      : contenidoTokens.derived.superficieClara,
                    backgroundImage: 'none',
                    border: `1px solid ${dividerColor}`,
                    borderRadius: `${contenidoTokens.radii.paso}px`,
                    overflow: 'hidden',
                    '&::before': { display: 'none' },
                  }}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon sx={{ color: accentColor }} />}
                    aria-controls={panelId}
                    id={headerId}
                    sx={{ px: { xs: 2, sm: 2.5 }, py: 0.75 }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: { xs: '0.96875rem', md: '1.0625rem' },
                        color: isDark ? brandColors.white : contenidoColors.tinta,
                      }}
                    >
                      {item.question}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails
                    sx={{ px: { xs: 2, sm: 2.5 }, pt: 0, pb: 2.5 }}
                  >
                    <Typography
                      sx={{
                        color: secondaryTextColor,
                        fontSize: { xs: '0.9375rem', md: '1rem' },
                        lineHeight: 1.65,
                      }}
                    >
                      {'answer' in item ? (
                        item.answer
                      ) : (
                        <>
                          {item.answerBeforeLink}
                          {item.linkType === 'whatsapp' ? (
                            <Link
                              href={guia.whatsapp}
                              target="_blank"
                              rel="noopener noreferrer"
                              sx={{ color: accentColor, fontWeight: 700 }}
                            >
                              {item.linkLabel}
                            </Link>
                          ) : (
                            <Link
                              component={NextLink}
                              href={item.linkHref ?? '/terminos-de-compra/'}
                              sx={{ color: accentColor, fontWeight: 700 }}
                            >
                              {item.linkLabel}
                            </Link>
                          )}
                          {item.answerAfterLink}
                        </>
                      )}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              );
            })}
          </Stack>
        </Container>
      </Box>

      {/* 5. VIDEO HORIZONTAL (16:9) */}
      <Box
        component="section"
        sx={{
          py: { xs: 4, md: 8 },
          borderTop: `1px solid ${dividerColor}`,
        }}
      >
        <Container maxWidth="lg">
          <Etiqueta texto={guia.video.eyebrow} />
          <Titular
            texto={guia.video.titleText}
            acento={guia.video.titleAccent}
            sx={{ mt: { xs: 1.5, md: 1.75 } }}
          />
          <Typography
            sx={{
              fontSize: { xs: '0.96875rem', md: '1.125rem' },
              lineHeight: 1.55,
              color: secondaryTextColor,
              mt: 1.25,
              maxWidth: 640,
            }}
          >
            {guia.video.description}
          </Typography>

          <Box
            data-testid="guia-video-slot"
            sx={{
              mt: { xs: 2.5, md: 3.5 },
              maxWidth: 880,
              aspectRatio: '16 / 9',
              borderRadius: `${contenidoTokens.radii.tarjeta}px`,
              overflow: 'hidden',
              border: `1px solid ${
                isDark
                  ? contenidoTokens.derived.bordeOscuroSutil
                  : alpha(contenidoColors.tinta, 0.14)
              }`,
              bgcolor: contenidoColors.tinta,
            }}
          >
            {renderVideoContent(
              guia.video.url,
              guia.video.titleText,
              guia.video.durationLabel,
              guia.video.placeholderTitle,
              guia.video.placeholderSubtitle
            )}
          </Box>
        </Container>
      </Box>

      {/* 6. CIERRE (sección azul completa) */}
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
            texto={guia.closingEditorial.titleText}
            acento={guia.closingEditorial.titleAccent}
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
            {guia.closingEditorial.description}
          </Typography>

          <Box sx={{ mt: { xs: 2.5, md: 3.5 } }}>
            <GuidePaymentButtons align="left" surface="blue" />
          </Box>

          <Box sx={{ mt: 3 }}>
            <Link
              component={NextLink}
              href={guia.closing.termsHref}
              sx={{
                color: alpha(brandColors.white, 0.82),
                fontSize: '0.84375rem',
                textDecoration: 'underline',
                '&:hover': {
                  color: contenidoTokens.derived.superficieClara,
                },
              }}
            >
              {guia.closing.termsLabel}
            </Link>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
