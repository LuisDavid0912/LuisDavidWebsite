'use client';

import { useState } from 'react';
import NextLink from 'next/link';
import {
  Box,
  Button,
  Container,
  Dialog,
  DialogContent,
  DialogTitle,
  Fade,
  Grid,
  IconButton,
  Stack,
  Typography,
  useMediaQuery,
} from '@mui/material';
import { alpha, darken, useTheme } from '@mui/material/styles';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CloseIcon from '@mui/icons-material/Close';
import { LeadCaptureForm, ResourceCard } from '@/components';
import {
  BloqueOscuro,
  Etiqueta,
  FondoCuadricula,
  Pildora,
  TarjetaContenido,
  Titular,
} from '@/components/contenido';
import { siteContent } from '@/content/site';
import { brandColors, contenidoColors, contenidoTokens } from '@/theme/tokens';

interface ResourceDetailContentProps {
  slug: string;
}

export default function ResourceDetailContent({ slug }: ResourceDetailContentProps) {
  const { resources } = siteContent;
  const resource = resources.items.find((r) => r.slug === slug);

  const [dialogOpen, setDialogOpen] = useState(false);
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));

  // Guard: should never happen since generateStaticParams constrains slugs
  if (!resource) return null;

  const secondaryTextColor = isDark
    ? contenidoTokens.derived.textoSecundarioOscuro
    : contenidoColors.grisTexto;
  const dividerColor = isDark
    ? contenidoTokens.derived.bordeOscuroSutil
    : contenidoColors.borde;
  const accentColor = isDark ? brandColors.secondary : brandColors.primary;
  const formatLabel =
    resource.type === 'video'
      ? resources.detail.formatVideoLabel
      : resources.detail.formatPdfLabel;
  const otherResources = resources.items.filter((item) => item.slug !== resource.slug);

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
            <Box sx={{ maxWidth: 920 }} data-testid="resource-detail-hero">
              <Box
                component={NextLink}
                href="/resources/"
                sx={{
                  display: 'inline-block',
                  fontFamily: contenidoTokens.fonts.mono,
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  color: accentColor,
                  textDecoration: 'none',
                  mb: { xs: 2, md: 2.5 },
                  '&:hover': {
                    textDecoration: 'underline',
                  },
                  '&:focus-visible': {
                    outline: `2px solid ${accentColor}`,
                    outlineOffset: 3,
                    borderRadius: '4px',
                  },
                }}
              >
                {resources.backLabel}
              </Box>

              <Box>
                <Etiqueta texto={`${resources.detail.eyebrowPrefix} · ${formatLabel}`} />
              </Box>

              <Titular
                texto={resource.title}
                nivel="hero"
                component="h1"
                sx={{
                  mt: { xs: 1.5, md: 2 },
                  maxWidth: 900,
                  fontSize: 'clamp(2.25rem, 5.4vw, 4.75rem)',
                }}
              />

              <Typography
                sx={{
                  fontSize: { xs: '0.96875rem', md: '1.25rem' },
                  lineHeight: { xs: 1.48, md: 1.5 },
                  color: secondaryTextColor,
                  mt: { xs: 1.5, md: 2.25 },
                  maxWidth: 660,
                }}
              >
                {resource.description}
              </Typography>

              <Stack
                direction="row"
                flexWrap="wrap"
                useFlexGap
                spacing={1}
                sx={{ mt: 2 }}
              >
                {resource.tags.map((tag) => (
                  <Pildora key={tag} texto={tag} variante="gris" />
                ))}
              </Stack>

              <Box sx={{ mt: { xs: 2.25, md: 3.25 } }}>
                <Button
                  type="button"
                  onClick={() => setDialogOpen(true)}
                  data-testid="resource-download-cta"
                  aria-label={`Descargar ${resource.title}`}
                  sx={{
                    bgcolor: brandColors.primary,
                    color: contenidoTokens.derived.superficieClara,
                    fontWeight: 800,
                    fontSize: { xs: '1rem', md: '1.0625rem' },
                    px: 3.25,
                    py: { xs: 1.4, md: 1.75 },
                    borderRadius: `${contenidoTokens.radii.boton}px`,
                    width: { xs: '100%', sm: 'auto' },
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
                  {resources.form.buttonLabel}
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

      {/* 2. CONTENIDO Y ACCESO */}
      <Box component="section" sx={{ py: { xs: 4, md: 8.5 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 3, md: 4 }} alignItems="flex-start">
            <Grid item xs={12} md={7}>
              <Etiqueta texto={resources.detail.aboutEyebrow} />
              <Titular
                texto={resources.detail.aboutTitleText}
                acento={resources.detail.aboutTitleAccent}
                sx={{ mt: { xs: 1.5, md: 1.75 } }}
              />

              <Typography
                sx={{
                  fontSize: { xs: '0.96875rem', md: '1.0625rem' },
                  lineHeight: 1.7,
                  color: secondaryTextColor,
                  mt: 2,
                  maxWidth: 640,
                  textAlign: 'left',
                }}
              >
                {resource.longDescription}
              </Typography>

              <TarjetaContenido
                sx={{
                  mt: { xs: 3, md: 4 },
                  p: { xs: 2.25, md: 3.25 },
                }}
              >
                <Etiqueta texto={resources.detail.includesEyebrow} tamano="chica" />
                <Typography
                  component="h3"
                  sx={{
                    mt: 1,
                    mb: 2,
                    fontSize: { xs: '1.125rem', md: '1.3rem' },
                    fontWeight: 800,
                    color: isDark ? brandColors.white : contenidoColors.tinta,
                  }}
                >
                  {resources.detail.includesTitle}
                </Typography>

                <Stack spacing={1.5}>
                  {resource.highlights.map((highlight) => (
                    <Stack
                      key={highlight}
                      direction="row"
                      spacing={1.5}
                      alignItems="flex-start"
                    >
                      <CheckCircleOutlineIcon
                        aria-hidden="true"
                        sx={{
                          color: accentColor,
                          fontSize: '1.25rem',
                          mt: 0.2,
                          flexShrink: 0,
                        }}
                      />
                      <Typography
                        sx={{
                          fontSize: { xs: '0.9375rem', md: '1rem' },
                          lineHeight: 1.55,
                          color: isDark ? brandColors.white : contenidoColors.tinta,
                        }}
                      >
                        {highlight}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </TarjetaContenido>
            </Grid>

            <Grid item xs={12} md={5}>
              <BloqueOscuro
                etiqueta={resources.detail.accessCardEyebrow}
                sx={{
                  p: { xs: 2.5, md: 3.5 },
                  position: { md: 'sticky' },
                  top: { md: 96 },
                }}
              >
                <Typography
                  component="h3"
                  sx={{
                    mt: 1.25,
                    fontSize: { xs: '1.25rem', md: '1.5rem' },
                    fontWeight: 800,
                    lineHeight: 1.2,
                    color: contenidoTokens.derived.superficieClara,
                  }}
                >
                  {resources.detail.accessCardTitle}
                </Typography>

                <Typography
                  sx={{
                    mt: 1.25,
                    fontSize: '0.9375rem',
                    lineHeight: 1.55,
                    color: contenidoTokens.derived.textoSecundarioOscuro,
                  }}
                >
                  {resource.ctaText}
                </Typography>

                <Box sx={{ mt: 2 }}>
                  <Pildora texto={formatLabel} variante="azul" />
                </Box>

                <Button
                  type="button"
                  variant="outlined"
                  fullWidth
                  onClick={() => setDialogOpen(true)}
                  aria-label={`Abrir formulario para descargar ${resource.title}`}
                  sx={{
                    mt: 2.5,
                    py: 1.35,
                    borderRadius: `${contenidoTokens.radii.boton}px`,
                    borderColor: brandColors.secondary,
                    color: brandColors.secondary,
                    fontWeight: 800,
                    fontSize: '0.96875rem',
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
                  {resources.form.buttonLabel}
                </Button>
              </BloqueOscuro>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* 3. MÁS RECURSOS */}
      {otherResources.length > 0 ? (
        <Box
          component="section"
          sx={{
            py: { xs: 4, md: 7.5 },
            borderTop: `1px solid ${dividerColor}`,
          }}
        >
          <Container maxWidth="lg">
            <Etiqueta texto={resources.detail.moreEyebrow} />
            <Titular
              texto={resources.detail.moreTitleText}
              acento={resources.detail.moreTitleAccent}
              sx={{ mt: { xs: 1.5, md: 1.75 } }}
            />

            <Grid
              container
              spacing={{ xs: 2, md: 2.5 }}
              sx={{ mt: { xs: 2, md: 3 } }}
            >
              {otherResources.map((item) => (
                <Grid item xs={12} sm={6} key={item.slug}>
                  <ResourceCard
                    slug={item.slug}
                    title={item.title}
                    description={item.description}
                    type={item.type}
                    tags={item.tags}
                  />
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>
      ) : null}

      {/* 4. CIERRE (sección azul completa) */}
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
            texto={resources.detail.closing.titleText}
            acento={resources.detail.closing.titleAccent}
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
            {resources.detail.closing.description}
          </Typography>

          <Button
            component={NextLink}
            href={resources.detail.closing.href}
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
            {resources.detail.closing.ctaLabel}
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

      {/* MODAL DE DESCARGA */}
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        fullScreen={fullScreen}
        maxWidth="sm"
        fullWidth
        aria-labelledby={`resource-dialog-title-${resource.slug}`}
        slotProps={{
          backdrop: {
            sx: {
              backgroundColor: alpha(contenidoColors.tinta, 0.72),
            },
          },
        }}
        PaperProps={{
          sx: {
            borderRadius: fullScreen ? 0 : `${contenidoTokens.radii.tarjeta}px`,
            boxShadow: 'none',
            backgroundImage: 'none',
            border: fullScreen ? 'none' : `1px solid ${dividerColor}`,
            bgcolor: isDark
              ? contenidoColors.oscuro
              : contenidoTokens.derived.superficieClara,
            color: isDark ? brandColors.white : contenidoColors.tinta,
            maxHeight: fullScreen ? '100%' : '90vh',
          },
        }}
      >
        <DialogTitle
          id={`resource-dialog-title-${resource.slug}`}
          sx={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 2,
            px: { xs: 2.5, sm: 3 },
            pt: { xs: 2.25, sm: 2.75 },
            pb: 0,
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Etiqueta texto={resources.detail.eyebrowPrefix} tamano="chica" />
            <Typography
              component="span"
              sx={{
                fontWeight: 800,
                display: 'block',
                mt: 0.75,
                fontSize: { xs: '1.15rem', sm: '1.3rem' },
                color: isDark ? brandColors.white : contenidoColors.tinta,
              }}
            >
              {resources.form.dialogTitle}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: accentColor,
                mt: 0.5,
                fontWeight: 600,
              }}
            >
              {resource.title}
            </Typography>
          </Box>
          <IconButton
            onClick={() => setDialogOpen(false)}
            aria-label={resources.detail.closeLabel}
            edge="end"
            sx={{
              mt: -0.5,
              color: isDark ? brandColors.white : contenidoColors.tinta,
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent
          sx={{
            px: { xs: 2.5, sm: 3 },
            pt: 2,
            pb: { xs: 3, sm: 3.5 },
          }}
        >
          <Typography
            variant="body2"
            sx={{
              color: secondaryTextColor,
              mb: 3,
              lineHeight: 1.55,
            }}
          >
            {resources.form.dialogDescription}
          </Typography>

          <LeadCaptureForm
            resourceSlug={resource.slug}
            downloadUrl={resource.downloadUrl}
            buttonLabel={resources.form.buttonLabel}
            successMessage={resources.form.successMessage}
          />
        </DialogContent>
      </Dialog>
    </Box>
  );
}
