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
  Paper,
  Stack,
  Typography,
  useTheme,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { alpha } from '@mui/material/styles';
import GuidePaymentButtons from '@/components/GuidePaymentButtons';
import { Kicker } from '@/components/editorial/primitives';
import { siteContent } from '@/content/site';
import { isStripeTestUrl } from '@/lib/guidePayments';
import { alphaLevels, brandColors } from '@/theme/tokens';

export default function GuideSalesPage() {
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';
  const { guia, social } = siteContent;

  const accentColor = isLight ? brandColors.primary : brandColors.secondary;
  const mutedText = isLight
    ? alpha(brandColors.black, alphaLevels.textSecondary)
    : alpha(brandColors.white, alphaLevels.textSecondary);
  const borderColor = isLight
    ? alpha(brandColors.black, alphaLevels.borderLight)
    : alpha(brandColors.white, alphaLevels.borderDark);
  const cardBg = isLight
    ? alpha(brandColors.black, alphaLevels.paperLight)
    : alpha(brandColors.white, alphaLevels.paperDark);
  const highlightBg = alpha(brandColors.primary, isLight ? 0.08 : 0.22);
  const highlightBorder = alpha(accentColor, isLight ? 0.22 : 0.35);
  const photoBg = alpha(brandColors.primary, isLight ? 0.07 : 0.16);
  const showTestNotice =
    process.env.NODE_ENV !== 'production' && isStripeTestUrl(guia.pagos.stripe.url);
  const encodedPhotoSrc = encodeURI(guia.header.photo);

  if (!guia.visible) {
    return (
      <Box
        sx={{
          minHeight: '65vh',
          display: 'flex',
          alignItems: 'center',
          py: { xs: 10, md: 14 },
          px: { xs: 2.5, md: 4 },
        }}
      >
        <Container maxWidth="sm">
          <Fade in timeout={400}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 4, md: 5 },
                textAlign: 'center',
                borderRadius: 3,
                bgcolor: cardBg,
                border: 1,
                borderColor,
              }}
            >
              <Typography
                variant="body1"
                sx={{
                  fontSize: { xs: '1.125rem', md: '1.25rem' },
                  lineHeight: 1.6,
                  color: 'text.primary',
                }}
              >
                {guia.hiddenState.beforeLink}
                <Link href={social.instagram} sx={{ fontWeight: 600, color: accentColor }}>
                  {guia.hiddenState.linkLabel}
                </Link>
                {guia.hiddenState.afterLink}
              </Typography>
            </Paper>
          </Fade>
        </Container>
      </Box>
    );
  }

  return (
    <Box sx={{ pb: { xs: 8, md: 12 } }}>
      {showTestNotice && (
        <Box
          sx={{
            bgcolor: alpha(brandColors.primary, isLight ? 0.1 : 0.28),
            borderBottom: 1,
            borderColor: alpha(accentColor, 0.25),
            py: 1,
            px: 2,
            textAlign: 'center',
          }}
        >
          <Typography
            variant="caption"
            sx={{
              color: isLight ? brandColors.primary : brandColors.secondary,
              fontWeight: 600,
              fontSize: '0.8125rem',
            }}
          >
            {guia.testModeNotice}
          </Typography>
        </Box>
      )}

      {/* 1. CABECERA */}
      <Box
        component="section"
        sx={{
          pt: { xs: 4, sm: 6, md: 9 },
          pb: { xs: 6, md: 9 },
          px: { xs: 2, sm: 3, md: 4 },
        }}
      >
        <Container maxWidth="md">
          <Fade in timeout={400}>
            <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
              <Grid item xs={12} md={7}>
                {/* Mobile author badge + eyebrow to keep CTA above the fold at 375px */}
                <Stack
                  direction="row"
                  spacing={1.5}
                  alignItems="center"
                  sx={{ mb: { xs: 2, md: 2.5 } }}
                >
                  <Box
                    sx={{
                      display: { xs: 'block', md: 'none' },
                      width: 56,
                      height: 56,
                      borderRadius: '50%',
                      overflow: 'hidden',
                      bgcolor: photoBg,
                      border: 1,
                      borderColor: alpha(accentColor, 0.25),
                      flexShrink: 0,
                    }}
                  >
                    <Box
                      component="img"
                      src={encodedPhotoSrc}
                      alt={guia.header.photoAlt}
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: '50% 10%',
                        transform: 'scale(1.35)',
                        display: 'block',
                      }}
                    />
                  </Box>

                  <Box>
                    <Kicker color={accentColor} mono>
                      {guia.header.eyebrow}
                    </Kicker>
                    <Typography
                      variant="caption"
                      sx={{
                        display: { xs: 'block', md: 'none' },
                        color: mutedText,
                        fontSize: '0.75rem',
                        mt: 0.25,
                      }}
                    >
                      {guia.header.authorCaption}
                    </Typography>
                  </Box>
                </Stack>

                <Typography
                  variant="h1"
                  component="h1"
                  sx={{
                    fontSize: { xs: '1.875rem', sm: '2.5rem', md: '3rem' },
                    fontWeight: 700,
                    lineHeight: 1.12,
                    letterSpacing: '-0.03em',
                    color: 'text.primary',
                    mb: 2,
                    textWrap: 'balance',
                  }}
                >
                  {guia.header.title}
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    fontSize: { xs: '1rem', md: '1.125rem' },
                    lineHeight: 1.55,
                    color: mutedText,
                    maxWidth: 560,
                    mb: { xs: 2.5, md: 3.5 },
                  }}
                >
                  {guia.header.subtitle}
                </Typography>

                <GuidePaymentButtons align="left" />
              </Grid>

              {/* Desktop portrait */}
              <Grid item xs={12} md={5} sx={{ display: { xs: 'none', md: 'block' } }}>
                <Box
                  sx={{
                    borderRadius: 4,
                    overflow: 'hidden',
                    bgcolor: photoBg,
                    border: 1,
                    borderColor: alpha(accentColor, 0.2),
                    aspectRatio: '4 / 5',
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'center',
                  }}
                >
                  <Box
                    component="img"
                    src={encodedPhotoSrc}
                    alt={guia.header.photoAlt}
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: '50% 8%',
                      display: 'block',
                    }}
                  />
                </Box>
              </Grid>
            </Grid>
          </Fade>
        </Container>
      </Box>

      {/* 2. EL PROBLEMA */}
      <Box
        component="section"
        sx={{
          py: { xs: 5, md: 7 },
          px: { xs: 2, sm: 3, md: 4 },
          borderTop: 1,
          borderColor,
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h2"
            component="h2"
            sx={{
              fontSize: { xs: '1.5rem', sm: '1.875rem', md: '2.25rem' },
              fontWeight: 700,
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              color: 'text.primary',
              mb: 2,
              maxWidth: 680,
            }}
          >
            {guia.problem.title}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: '1rem', md: '1.125rem' },
              lineHeight: 1.65,
              color: mutedText,
              maxWidth: 680,
            }}
          >
            {guia.problem.description}
          </Typography>
        </Container>
      </Box>

      {/* 3. LO QUE VAS A TENER */}
      <Box
        component="section"
        sx={{
          py: { xs: 5, md: 7 },
          px: { xs: 2, sm: 3, md: 4 },
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h2"
            component="h2"
            sx={{
              fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' },
              fontWeight: 700,
              letterSpacing: '-0.02em',
              color: 'text.primary',
              mb: 3,
            }}
          >
            {guia.included.title}
          </Typography>

          <Stack spacing={1.5} sx={{ mb: 3 }}>
            {guia.included.items.map((item) => (
              <Paper
                key={item}
                elevation={0}
                sx={{
                  p: { xs: 2, sm: 2.5 },
                  borderRadius: 2.5,
                  bgcolor: cardBg,
                  border: 1,
                  borderColor,
                }}
              >
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: { xs: '1rem', md: '1.0625rem' },
                    fontWeight: 500,
                    color: 'text.primary',
                  }}
                >
                  {item}
                </Typography>
              </Paper>
            ))}
          </Stack>

          <Typography
            variant="body2"
            sx={{
              color: mutedText,
              fontSize: { xs: '0.9375rem', md: '1rem' },
              lineHeight: 1.6,
              maxWidth: 640,
            }}
          >
            {guia.included.formatNote}
          </Typography>
        </Container>
      </Box>

      {/* 4. RESALTADO */}
      <Box
        component="section"
        sx={{
          py: { xs: 3, md: 4 },
          px: { xs: 2, sm: 3, md: 4 },
        }}
      >
        <Container maxWidth="md">
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, sm: 4 },
              borderRadius: 3,
              bgcolor: highlightBg,
              border: 1,
              borderColor: highlightBorder,
              textAlign: { xs: 'left', sm: 'center' },
            }}
          >
            <Typography
              variant="h3"
              component="p"
              sx={{
                fontSize: { xs: '1.1875rem', sm: '1.375rem', md: '1.5rem' },
                fontWeight: 600,
                lineHeight: 1.4,
                color: 'text.primary',
                maxWidth: 680,
                mx: { sm: 'auto' },
              }}
            >
              {guia.highlight}
            </Typography>
          </Paper>
        </Container>
      </Box>

      {/* 5. PREGUNTAS FRECUENTES */}
      <Box
        component="section"
        sx={{
          py: { xs: 5, md: 7 },
          px: { xs: 2, sm: 3, md: 4 },
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h2"
            component="h2"
            sx={{
              fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' },
              fontWeight: 700,
              letterSpacing: '-0.02em',
              color: 'text.primary',
              mb: 3,
            }}
          >
            {guia.faq.title}
          </Typography>

          <Stack spacing={1.5}>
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
                    bgcolor: cardBg,
                    border: 1,
                    borderColor,
                    borderRadius: 2,
                    overflow: 'hidden',
                    '&::before': { display: 'none' },
                  }}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon sx={{ color: accentColor }} />}
                    aria-controls={panelId}
                    id={headerId}
                    sx={{ px: { xs: 2, sm: 2.5 }, py: 0.5 }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 600,
                        fontSize: { xs: '0.975rem', md: '1.05rem' },
                        color: 'text.primary',
                      }}
                    >
                      {item.question}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ px: { xs: 2, sm: 2.5 }, pt: 0, pb: 2.5 }}>
                    <Typography
                      variant="body2"
                      sx={{
                        color: mutedText,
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
                              sx={{ color: accentColor, fontWeight: 600 }}
                            >
                              {item.linkLabel}
                            </Link>
                          ) : (
                            <Link
                              component={NextLink}
                              href={item.linkHref ?? '/terminos-de-compra/'}
                              sx={{ color: accentColor, fontWeight: 600 }}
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

      {/* 6. CIERRE */}
      <Box
        component="section"
        sx={{
          pt: { xs: 3, md: 5 },
          px: { xs: 2, sm: 3, md: 4 },
        }}
      >
        <Container maxWidth="md">
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3.5, sm: 5 },
              borderRadius: 3,
              bgcolor: cardBg,
              border: 1,
              borderColor,
              textAlign: 'center',
            }}
          >
            <Typography
              variant="h2"
              component="h2"
              sx={{
                fontSize: { xs: '1.625rem', sm: '2rem', md: '2.25rem' },
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: 'text.primary',
                mb: 2,
                textWrap: 'balance',
              }}
            >
              {guia.closing.title}
            </Typography>

            <GuidePaymentButtons align="center" />

            <Box sx={{ mt: 3 }}>
              <Link
                component={NextLink}
                href={guia.closing.termsHref}
                variant="caption"
                sx={{
                  color: mutedText,
                  fontSize: '0.8125rem',
                  textDecoration: 'underline',
                  '&:hover': {
                    color: accentColor,
                  },
                }}
              >
                {guia.closing.termsLabel}
              </Link>
            </Box>
          </Paper>
        </Container>
      </Box>
    </Box>
  );
}
