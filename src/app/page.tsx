'use client';

import type { ReactNode } from 'react';
import NextLink from 'next/link';
import {
  Box,
  Container,
  Fade,
  Grid,
  Link as MuiLink,
  Stack,
  Typography,
} from '@mui/material';
import ChatBubbleOutlineOutlinedIcon from '@mui/icons-material/ChatBubbleOutlineOutlined';
import EditNoteOutlinedIcon from '@mui/icons-material/EditNoteOutlined';
import PeopleOutlineOutlinedIcon from '@mui/icons-material/PeopleOutlineOutlined';
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined';
import LanguageOutlinedIcon from '@mui/icons-material/LanguageOutlined';
import ViewKanbanOutlinedIcon from '@mui/icons-material/ViewKanbanOutlined';
import InstagramIcon from '@mui/icons-material/Instagram';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import {
  CtaButton,
  LeadCaptureForm,
  SectionHeader,
  SurfaceCard,
} from '@/components';
import { siteContent } from '@/content/site';

const HELP_ICONS: Record<string, ReactNode> = {
  mensajes: <ChatBubbleOutlineOutlinedIcon color="primary" fontSize="medium" aria-hidden="true" />,
  contenido: <EditNoteOutlinedIcon color="primary" fontSize="medium" aria-hidden="true" />,
  seguimiento: <PeopleOutlineOutlinedIcon color="primary" fontSize="medium" aria-hidden="true" />,
  'en-linea': <StorefrontOutlinedIcon color="primary" fontSize="medium" aria-hidden="true" />,
};

const BUSINESS_ICONS: Record<string, ReactNode> = {
  sitio: <LanguageOutlinedIcon color="primary" fontSize="medium" aria-hidden="true" />,
  crm: <ViewKanbanOutlinedIcon color="primary" fontSize="medium" aria-hidden="true" />,
  instagram: <InstagramIcon color="primary" fontSize="medium" aria-hidden="true" />,
  whatsapp: <WhatsAppIcon color="primary" fontSize="medium" aria-hidden="true" />,
};

export default function Home() {
  const { home, guia, newsletter } = siteContent;
  const formattedGuidePrice = `$${guia.precio.toLocaleString('es-MX')} ${guia.moneda}`;

  return (
    <Box>
      {/* 1. INICIO */}
      <Box
        component="section"
        sx={{
          py: { xs: 5, sm: 7, md: 9 },
        }}
      >
        <Container maxWidth="lg">
          <Fade in timeout={300}>
            <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
              <Grid item xs={12} md={7}>
                <Typography
                  variant="overline"
                  color="text.secondary"
                  component="p"
                  sx={{ mb: 1.5 }}
                >
                  {home.hero.eyebrow}
                </Typography>

                <Typography
                  variant="h1"
                  component="h1"
                  sx={{
                    fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
                    lineHeight: 1.15,
                    mb: 2,
                    maxWidth: 620,
                  }}
                >
                  {home.hero.titleBefore}
                  <Box component="span" sx={{ color: 'primary.main' }}>
                    {home.hero.titleHighlight}
                  </Box>
                  {home.hero.titleAfter}
                </Typography>

                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{
                    maxWidth: 600,
                    mb: { xs: 3, md: 4 },
                  }}
                >
                  {home.hero.description}
                </Typography>

                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={{ xs: 2, sm: 3 }}
                  alignItems={{ xs: 'stretch', sm: 'center' }}
                >
                  <CtaButton
                    component={NextLink}
                    href={home.hero.primaryCta.href}
                    size="large"
                  >
                    {home.hero.primaryCta.label}
                  </CtaButton>

                  <MuiLink
                    component={NextLink}
                    href={home.hero.secondaryLink.href}
                    variant="body1"
                    sx={{
                      fontWeight: 600,
                      textAlign: { xs: 'center', sm: 'left' },
                      py: 1,
                    }}
                  >
                    {home.hero.secondaryLink.label}
                  </MuiLink>
                </Stack>
              </Grid>

              <Grid item xs={12} md={5}>
                <Box
                  component="img"
                  src={home.hero.photo}
                  alt={home.hero.photoAlt}
                  width={1120}
                  height={1400}
                  sx={{
                    width: '100%',
                    maxWidth: { xs: 320, sm: 380, md: '100%' },
                    aspectRatio: '4 / 5',
                    height: 'auto',
                    objectFit: 'cover',
                    borderRadius: 2,
                    display: 'block',
                    mx: 'auto',
                  }}
                />
              </Grid>
            </Grid>
          </Fade>
        </Container>
      </Box>

      {/* 2. EL PROBLEMA */}
      <Box
        component="section"
        sx={{
          py: { xs: 6, md: 9 },
          borderTop: 1,
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="lg">
          <SectionHeader
            meta={home.problem.eyebrow}
            title={home.problem.title}
            headingComponent="h2"
          />

          <Stack spacing={2} sx={{ mt: 3, maxWidth: 680 }}>
            {home.problem.paragraphs.map((paragraph) => (
              <Typography key={paragraph} variant="body1" color="text.secondary">
                {paragraph}
              </Typography>
            ))}
          </Stack>
        </Container>
      </Box>

      {/* 3. CÓMO TE AYUDO */}
      <Box
        component="section"
        sx={{
          py: { xs: 6, md: 9 },
          borderTop: 1,
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="lg">
          <SectionHeader
            meta={home.howIHelp.eyebrow}
            title={home.howIHelp.title}
            headingComponent="h2"
          />

          <Grid container spacing={2.5} sx={{ mt: 2 }}>
            {home.howIHelp.items.map((item) => (
              <Grid item xs={12} sm={6} key={item.id}>
                <SurfaceCard sx={{ height: '100%' }}>
                  <Stack spacing={1.5}>
                    <Box>{HELP_ICONS[item.id]}</Box>
                    <Typography variant="h5" component="h3">
                      {item.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {item.description}
                    </Typography>
                  </Stack>
                </SurfaceCard>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 4. LO QUE YA FUNCIONA EN MI NEGOCIO */}
      <Box
        component="section"
        sx={{
          py: { xs: 6, md: 9 },
          borderTop: 1,
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="lg">
          <SectionHeader
            meta={home.myBusiness.eyebrow}
            title={home.myBusiness.title}
            subtitle={home.myBusiness.description}
            headingComponent="h2"
          />

          <Grid container spacing={2.5} sx={{ mt: 2 }}>
            {home.myBusiness.items.map((item) => {
              const hasImage = Boolean(item.imagen && item.imagen.trim());

              return (
                <Grid item xs={12} sm={6} key={item.id}>
                  <SurfaceCard sx={{ height: '100%' }}>
                    <Stack spacing={1.5}>
                      {hasImage ? (
                        <Box
                          component="img"
                          src={item.imagen}
                          alt={item.title}
                          width={800}
                          height={500}
                          sx={{
                            width: '100%',
                            aspectRatio: '16 / 10',
                            height: 'auto',
                            objectFit: 'cover',
                            borderRadius: 1,
                            display: 'block',
                          }}
                        />
                      ) : (
                        <Box>{BUSINESS_ICONS[item.id]}</Box>
                      )}
                      <Typography variant="h5" component="h3">
                        {item.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {item.description}
                      </Typography>
                    </Stack>
                  </SurfaceCard>
                </Grid>
              );
            })}
          </Grid>
        </Container>
      </Box>

      {/* 5. POR DÓNDE EMPEZAR */}
      <Box
        component="section"
        sx={{
          py: { xs: 6, md: 9 },
          borderTop: 1,
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="lg">
          <SectionHeader
            meta={home.start.eyebrow}
            title={home.start.title}
            headingComponent="h2"
          />

          <Grid container spacing={2.5} sx={{ mt: 2 }}>
            {/* Paso 1 */}
            <Grid item xs={12} md={4}>
              <SurfaceCard
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <Stack spacing={1.5} sx={{ flexGrow: 1 }}>
                  <Typography variant="overline" color="text.secondary">
                    {home.start.step1.number}
                  </Typography>
                  <Typography variant="h5" component="h3">
                    {home.start.step1.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {home.start.step1.description}
                  </Typography>
                  <Box sx={{ pt: 1, mt: 'auto' }}>
                    <CtaButton
                      component={NextLink}
                      href={home.start.step1.href}
                      sx={{ width: { xs: '100%', sm: 'auto' } }}
                    >
                      {home.start.step1.ctaLabel}
                    </CtaButton>
                  </Box>
                </Stack>
              </SurfaceCard>
            </Grid>

            {/* Paso 2 */}
            <Grid item xs={12} md={4}>
              <SurfaceCard
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <Stack spacing={1.5} sx={{ flexGrow: 1 }}>
                  <Typography variant="overline" color="text.secondary">
                    {home.start.step2.number}
                  </Typography>
                  <Typography variant="h5" component="h3">
                    {home.start.step2.title}
                  </Typography>
                  <Typography variant="h4" component="p" color="primary.main">
                    {formattedGuidePrice}
                  </Typography>
                  <Box sx={{ pt: 1, mt: 'auto' }}>
                    <MuiLink
                      component={NextLink}
                      href={home.start.step2.href}
                      variant="body2"
                      sx={{ fontWeight: 600 }}
                    >
                      {home.start.step2.linkLabel}
                    </MuiLink>
                  </Box>
                </Stack>
              </SurfaceCard>
            </Grid>

            {/* Paso 3 */}
            <Grid item xs={12} md={4}>
              <SurfaceCard
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <Stack spacing={1.5} sx={{ flexGrow: 1 }}>
                  <Typography variant="overline" color="text.secondary">
                    {home.start.step3.number}
                  </Typography>
                  <Typography variant="h5" component="h3">
                    {home.start.step3.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {home.start.step3.description}
                  </Typography>
                  <Typography variant="h4" component="p" color="text.primary">
                    {home.start.step3.price}
                  </Typography>
                  {!home.start.step3.disponible && (
                    <Box sx={{ pt: 1, mt: 'auto' }}>
                      <Typography variant="overline" color="text.secondary">
                        {home.start.step3.soonLabel}
                      </Typography>
                    </Box>
                  )}
                </Stack>
              </SurfaceCard>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* 6. SOBRE MÍ, EN CORTO */}
      <Box
        component="section"
        sx={{
          py: { xs: 6, md: 9 },
          borderTop: 1,
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="lg">
          <SurfaceCard>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={3}
              alignItems={{ xs: 'flex-start', sm: 'center' }}
            >
              <Box
                component="img"
                src={home.aboutShort.photo}
                alt={home.aboutShort.photoAlt}
                width={800}
                height={1200}
                sx={{
                  width: 72,
                  height: 72,
                  aspectRatio: '1 / 1',
                  objectFit: 'cover',
                  objectPosition: '50% 15%',
                  borderRadius: '50%',
                  flexShrink: 0,
                  display: 'block',
                }}
              />
              <Stack spacing={1.5} sx={{ minWidth: 0 }}>
                <Typography variant="body1" color="text.primary" sx={{ maxWidth: 680 }}>
                  {home.aboutShort.text}
                </Typography>
                <Box>
                  <MuiLink
                    component={NextLink}
                    href={home.aboutShort.href}
                    variant="body2"
                    sx={{ fontWeight: 600 }}
                  >
                    {home.aboutShort.linkLabel}
                  </MuiLink>
                </Box>
              </Stack>
            </Stack>
          </SurfaceCard>
        </Container>
      </Box>

      {/* 7. NEWSLETTER */}
      <Box
        component="section"
        id="newsletter"
        sx={{
          py: { xs: 6, md: 9 },
          borderTop: 1,
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="lg">
          <SectionHeader
            meta={newsletter.subtitle}
            title={newsletter.title}
            subtitle={newsletter.description}
            headingComponent="h2"
          />

          <Box sx={{ mt: 3, maxWidth: 720 }}>
            <LeadCaptureForm variant="compact" />
          </Box>
        </Container>
      </Box>

      {/* 8. CIERRE */}
      <Box
        component="section"
        sx={{
          py: { xs: 6, md: 9 },
          borderTop: 1,
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="lg">
          <SurfaceCard sx={{ p: { xs: 3, sm: 5 } }}>
            <Stack spacing={2} alignItems="flex-start">
              <Typography variant="h2" component="h2">
                {home.closing.title}
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 560 }}>
                {home.closing.description}
              </Typography>
              <CtaButton
                component={NextLink}
                href={home.closing.href}
                size="large"
                sx={{ width: { xs: '100%', sm: 'auto' } }}
              >
                {home.closing.ctaLabel}
              </CtaButton>
            </Stack>
          </SurfaceCard>
        </Container>
      </Box>
    </Box>
  );
}
