'use client';

import { useRef } from 'react';
import { Box, Container, Stack, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import DiagnosticSurvey, {
  type DiagnosticSurveyHandle,
} from '@/components/DiagnosticSurvey';
import {
  Etiqueta,
  FondoCuadricula,
  Pildora,
  Resaltado,
  Titular,
} from '@/components/contenido';
import CtaButton from '@/components/ui/CtaButton';
import { siteContent } from '@/content/site';
import { brandColors, contenidoColors, contenidoTokens } from '@/theme/tokens';

export default function DiagnosticPage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { diagnostic } = siteContent;

  const surveySectionRef = useRef<HTMLElement | null>(null);
  const surveyRef = useRef<DiagnosticSurveyHandle | null>(null);

  const secondaryTextColor = isDark
    ? contenidoTokens.derived.textoSecundarioOscuro
    : contenidoColors.grisTexto;

  const handleStart = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    surveySectionRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });

    surveyRef.current?.focusCurrentHeading();
  };

  return (
    <Box
      sx={{
        bgcolor: isDark ? contenidoColors.tinta : brandColors.white,
        color: isDark ? brandColors.white : contenidoColors.tinta,
        minHeight: '100%',
      }}
    >
      <FondoCuadricula
        component="section"
        sx={{
          pt: { xs: 2.5, sm: 4, md: 5 },
          pb: { xs: 3.5, sm: 5, md: 6 },
          overflowX: 'clip',
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ maxWidth: { xs: 920, md: 720 }, mx: { md: 'auto' } }}>
            <Etiqueta texto={diagnostic.hero.eyebrow} />

            <Titular
              texto={diagnostic.hero.titleBefore}
              nivel="hero"
              component="h1"
              sx={{ mt: { xs: 1.5, md: 2 } }}
            >
              {' '}
              <Resaltado texto={diagnostic.hero.titleHighlight} />{' '}
              {diagnostic.hero.titleAfter}
            </Titular>

            <Typography
              sx={{
                fontSize: { xs: '0.96875rem', md: '1.1875rem' },
                lineHeight: 1.5,
                color: secondaryTextColor,
                mt: { xs: 1.5, md: 2.25 },
                maxWidth: 620,
              }}
            >
              {diagnostic.hero.description}
            </Typography>

            <Stack
              direction="row"
              flexWrap="wrap"
              useFlexGap
              spacing={1}
              sx={{ mt: { xs: 1.75, md: 2.25 } }}
            >
              {diagnostic.hero.pills.map((pill) => (
                <Pildora key={pill} texto={pill} variante="gris" />
              ))}
            </Stack>

            <Box sx={{ mt: { xs: 2.25, md: 3 } }}>
              <CtaButton
                onClick={handleStart}
                endIcon={<KeyboardArrowDownIcon aria-hidden="true" />}
                sx={{
                  width: { xs: '100%', sm: 'auto' },
                  px: 3.25,
                  py: { xs: 1.4, md: 1.6 },
                  fontSize: { xs: '1rem', md: '1.0625rem' },
                  fontWeight: 800,
                  borderRadius: `${contenidoTokens.radii.boton}px`,
                }}
              >
                {diagnostic.hero.ctaLabel}
              </CtaButton>
            </Box>
          </Box>
        </Container>
      </FondoCuadricula>

      <Box
        component="section"
        id="encuesta"
        ref={surveySectionRef}
        sx={{
          py: { xs: 3, md: 6 },
          scrollMarginTop: { xs: '72px', md: '84px' },
        }}
      >
        <DiagnosticSurvey ref={surveyRef} />
      </Box>
    </Box>
  );
}
