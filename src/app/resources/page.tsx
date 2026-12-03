'use client';

import { Box, Container, Fade, Grid, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { GuidePromoBanner, LeadCaptureForm, ResourceCard } from '@/components';
import {
  Etiqueta,
  FondoCuadricula,
  Resaltado,
  Titular,
} from '@/components/contenido';
import { siteContent } from '@/content/site';
import { brandColors, contenidoColors, contenidoTokens } from '@/theme/tokens';

export default function ResourcesPage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { resources, newsletter } = siteContent;
  const secondaryTextColor = isDark
    ? contenidoTokens.derived.textoSecundarioOscuro
    : contenidoColors.grisTexto;
  const dividerColor = isDark
    ? contenidoTokens.derived.bordeOscuroSutil
    : contenidoColors.borde;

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
          pb: { xs: 4, sm: 5.5, md: 8 },
          overflowX: 'clip',
        }}
      >
        <Container maxWidth="lg">
          <Fade in timeout={250}>
            <Box sx={{ maxWidth: 820 }} data-testid="resources-hero">
              <Etiqueta texto={resources.eyebrow} />

              <Titular
                texto={resources.titleBefore}
                nivel="hero"
                component="h1"
                sx={{ mt: { xs: 1.5, md: 2 } }}
              >
                {' '}
                <Resaltado texto={resources.titleHighlight} conPunto />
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
                {resources.lead}
              </Typography>
            </Box>
          </Fade>
        </Container>
      </FondoCuadricula>

      {/* 2. BANNER DE GUÍA DESTACADA */}
      {siteContent.guia.visible ? (
        <Box component="section" sx={{ pt: { xs: 3.5, md: 6 } }}>
          <Container maxWidth="lg">
            <GuidePromoBanner />
          </Container>
        </Box>
      ) : null}

      {/* 3. CATÁLOGO DE RECURSOS */}
      <Box
        component="section"
        sx={{ pt: { xs: 3.5, md: 7 }, pb: { xs: 4.5, md: 8.5 } }}
      >
        <Container maxWidth="lg">
          <Etiqueta texto={resources.catalogEyebrow} />
          <Titular
            texto={resources.catalogTitleText}
            acento={resources.catalogTitleAccent}
            sx={{ mt: { xs: 1.75, md: 2 } }}
          />

          {resources.items.length === 0 ? (
            <Typography
              sx={{
                mt: 3,
                fontSize: '1rem',
                color: secondaryTextColor,
              }}
            >
              {resources.emptyMessage}
            </Typography>
          ) : (
            <Grid
              container
              spacing={{ xs: 2, md: 2.5 }}
              sx={{ mt: { xs: 2, md: 3.5 } }}
            >
              {resources.items.map((resource) => (
                <Grid item xs={12} sm={6} lg={4} key={resource.slug}>
                  <ResourceCard
                    slug={resource.slug}
                    title={resource.title}
                    description={resource.description}
                    type={resource.type}
                    tags={resource.tags}
                  />
                </Grid>
              ))}
            </Grid>
          )}
        </Container>
      </Box>

      {/* 4. NEWSLETTER */}
      <Box
        component="section"
        id="newsletter"
        sx={{
          py: { xs: 4, md: 8 },
          borderTop: `1px solid ${dividerColor}`,
        }}
      >
        <Container maxWidth="lg">
          <Etiqueta texto={newsletter.subtitle} />
          <Titular
            texto={resources.newsletterTitleText}
            acento={resources.newsletterTitleAccent}
            sx={{ mt: { xs: 1.75, md: 2 } }}
          />
          <Typography
            sx={{
              fontSize: { xs: '0.9375rem', md: '1.125rem' },
              color: secondaryTextColor,
              mt: 1.25,
              maxWidth: 600,
            }}
          >
            {newsletter.description}
          </Typography>

          <Box sx={{ mt: { xs: 2.25, md: 3 }, maxWidth: 720 }}>
            <LeadCaptureForm variant="compact" />
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
