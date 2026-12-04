'use client';

import { Box, Container, Fade, Grid, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { LeadCaptureForm, ResourceProductCard } from '@/components';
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
  const { resources, newsletter, guia } = siteContent;
  const { hub } = resources;

  const secondaryTextColor = isDark
    ? contenidoTokens.derived.textoSecundarioOscuro
    : contenidoColors.grisTexto;
  const dividerColor = isDark
    ? contenidoTokens.derived.bordeOscuroSutil
    : contenidoColors.borde;

  const visibleProducts = hub.products.filter(
    (product) =>
      product.visible && (product.id !== 'guia-posts-ia' || guia.visible)
  );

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
            <Box sx={{ maxWidth: 820 }} data-testid="resources-hero">
              <Etiqueta texto={hub.eyebrow} />

              <Titular
                texto={hub.titleBefore}
                nivel="hero"
                component="h1"
                sx={{ mt: { xs: 1.5, md: 2 } }}
              >
                {' '}
                <Resaltado texto={hub.titleHighlight} conPunto />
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
                {hub.lead}
              </Typography>
            </Box>
          </Fade>
        </Container>
      </FondoCuadricula>

      {/* 2. CATÁLOGO DE PRODUCTOS Y RECURSOS */}
      <Box
        component="section"
        sx={{
          py: { xs: 4, md: 8.5 },
          borderTop: `1px solid ${dividerColor}`,
        }}
      >
        <Container maxWidth="lg">
          <Etiqueta texto={hub.catalogEyebrow} />
          <Titular
            texto={hub.catalogTitleText}
            acento={hub.catalogTitleAccent}
            sx={{ mt: { xs: 1.75, md: 2 } }}
          />
          <Typography
            sx={{
              fontSize: { xs: '0.96875rem', md: '1.125rem' },
              lineHeight: 1.5,
              color: secondaryTextColor,
              mt: 1.25,
              maxWidth: 620,
            }}
          >
            {hub.catalogDescription}
          </Typography>

          {visibleProducts.length === 0 ? (
            <Typography
              sx={{
                mt: 3,
                fontSize: '1rem',
                color: secondaryTextColor,
              }}
            >
              {hub.emptyMessage}
            </Typography>
          ) : (
            <Grid
              container
              spacing={{ xs: 2.5, md: 3 }}
              sx={{ mt: { xs: 2, md: 3.5 } }}
            >
              {visibleProducts.map((product) => (
                <Grid item xs={12} md={6} key={product.id}>
                  <ResourceProductCard product={product} />
                </Grid>
              ))}
            </Grid>
          )}
        </Container>
      </Box>

      {/* 3. NEWSLETTER */}
      <Box
        component="section"
        id="newsletter"
        sx={{
          py: { xs: 4, md: 8.5 },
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
