'use client';

import { useEffect, useRef, useState } from 'react';
import NextLink from 'next/link';
import {
  Box,
  Button,
  CircularProgress,
  Container,
  Fade,
  Link as MuiLink,
  Stack,
  Typography,
} from '@mui/material';
import { alpha, darken, useTheme } from '@mui/material/styles';
import { Etiqueta, TarjetaContenido, Titular } from '@/components/contenido';
import { siteContent } from '@/content/site';
import {
  isValidUnsubscribeToken,
  requestUnsubscribe,
} from '@/services/unsubscribe';
import { brandColors, contenidoColors, contenidoTokens } from '@/theme/tokens';

type ViewState =
  | 'checking'
  | 'confirm'
  | 'loading'
  | 'done'
  | 'invalid'
  | 'error';

export default function UnsubscribeContent() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { notevayas } = siteContent;

  const [viewState, setViewState] = useState<ViewState>('checking');
  const [token, setToken] = useState<string | null>(null);
  const hasInteractedRef = useRef(false);
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  const secondaryTextColor = isDark
    ? contenidoTokens.derived.textoSecundarioOscuro
    : contenidoColors.grisTexto;
  const accentColor = isDark ? brandColors.secondary : brandColors.primary;
  const isLoading = viewState === 'loading';
  const isAlertCard = viewState === 'invalid' || viewState === 'error';

  // Read token from query string on the client only. Never unsubscribe on load.
  useEffect(() => {
    const rawToken = new URLSearchParams(window.location.search).get('t');
    if (isValidUnsubscribeToken(rawToken)) {
      setToken(rawToken.trim());
      setViewState('confirm');
    } else {
      setViewState('invalid');
    }
  }, []);

  // Move focus and scroll only on transitions after user interaction.
  useEffect(() => {
    if (!hasInteractedRef.current) return;
    if (
      viewState === 'done' ||
      viewState === 'invalid' ||
      viewState === 'error'
    ) {
      const title = headingRef.current;
      title?.focus({ preventScroll: true });
      title?.scrollIntoView({ block: 'center' });
    }
  }, [viewState]);

  const handleUnsubscribe = async () => {
    if (!token || viewState === 'loading') return;
    hasInteractedRef.current = true;
    setViewState('loading');
    const result = await requestUnsubscribe(token);
    setViewState(result.status);
  };

  const titleSx = {
    mt: { xs: 1.25, md: 1.5 },
    fontSize: {
      xs: 'clamp(2rem, 8vw, 2.5rem)',
      md: 'clamp(2.25rem, 3.8vw, 3rem)',
    },
    '&:focus': {
      outline: 'none',
    },
    '&.Mui-focusVisible, &:focus-visible': {
      outline: '2px solid',
      outlineColor: accentColor,
      outlineOffset: 4,
      borderRadius: '6px',
    },
  } as const;

  const primaryButtonSx = {
    bgcolor: brandColors.primary,
    color: contenidoTokens.derived.superficieClara,
    fontWeight: 800,
    fontSize: { xs: '0.96875rem', md: '1rem' },
    px: 3,
    py: 1.5,
    minHeight: 56,
    borderRadius: `${contenidoTokens.radii.boton}px`,
    boxShadow: 'none',
    textTransform: 'none',
    justifyContent: 'center',
    '&:hover': {
      bgcolor: darken(brandColors.primary, 0.15),
      boxShadow: 'none',
    },
    '&.Mui-disabled': {
      bgcolor: alpha(brandColors.primary, 0.45),
      color: alpha(contenidoTokens.derived.superficieClara, 0.8),
    },
    '&.Mui-focusVisible, &:focus-visible': {
      outline: '2px solid',
      outlineColor: brandColors.secondary,
      outlineOffset: 2,
    },
  } as const;

  const secondaryButtonSx = {
    borderWidth: 2,
    borderColor: accentColor,
    color: accentColor,
    fontWeight: 800,
    fontSize: { xs: '0.96875rem', md: '1rem' },
    px: 3,
    py: 1.5,
    minHeight: 56,
    borderRadius: `${contenidoTokens.radii.boton}px`,
    boxShadow: 'none',
    textTransform: 'none',
    justifyContent: 'center',
    '&:hover': {
      borderWidth: 2,
      borderColor: accentColor,
      bgcolor: alpha(accentColor, 0.08),
      boxShadow: 'none',
    },
    '&.Mui-disabled': {
      borderWidth: 2,
      borderColor: alpha(accentColor, 0.45),
      color: alpha(accentColor, 0.65),
    },
    '&.Mui-focusVisible, &:focus-visible': {
      outline: '2px solid',
      outlineColor: accentColor,
      outlineOffset: 2,
    },
  } as const;

  return (
    <Box
      component="section"
      sx={{
        bgcolor: isDark ? contenidoColors.tinta : brandColors.white,
        color: isDark ? brandColors.white : contenidoColors.tinta,
        minHeight: { xs: 'calc(100vh - 140px)', md: 'calc(100vh - 160px)' },
        display: 'flex',
        alignItems: 'center',
        py: { xs: 5, md: 9 },
        overflowX: 'clip',
      }}
    >
      <Container maxWidth="sm">
        <TarjetaContenido
          variante={isAlertCard ? 'alerta' : 'destacada'}
          sx={{
            p: { xs: 2.5, sm: 3.5, md: 4 },
            minHeight: { xs: 280, sm: 260 },
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          {viewState === 'checking' && (
            <Box
              role="status"
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flex: 1,
                py: 4,
              }}
            >
              <CircularProgress
                size={28}
                aria-label={notevayas.checkingAriaLabel}
                sx={{ color: accentColor }}
              />
            </Box>
          )}

          {(viewState === 'confirm' || viewState === 'loading') && (
            <Fade in key="confirm" timeout={250}>
              <Box>
                <Etiqueta texto={notevayas.confirm.eyebrow} />
                <Titular
                  component="h1"
                  texto={notevayas.confirm.titleText}
                  acento={notevayas.confirm.titleAccent}
                  sx={titleSx}
                />
                <Typography
                  sx={{
                    fontSize: { xs: '0.96875rem', md: '1.0625rem' },
                    lineHeight: 1.55,
                    color: secondaryTextColor,
                    mt: 1.5,
                  }}
                >
                  {notevayas.confirm.description}
                </Typography>

                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={1.5}
                  sx={{ mt: 3 }}
                >
                  {isLoading ? (
                    <Button
                      type="button"
                      disabled
                      sx={{
                        ...primaryButtonSx,
                        flex: { sm: 1 },
                        width: { xs: '100%', sm: 'auto' },
                      }}
                    >
                      {notevayas.confirm.stayLabel}
                    </Button>
                  ) : (
                    <Button
                      component={NextLink}
                      href={notevayas.confirm.stayHref}
                      sx={{
                        ...primaryButtonSx,
                        flex: { sm: 1 },
                        width: { xs: '100%', sm: 'auto' },
                      }}
                    >
                      {notevayas.confirm.stayLabel}
                    </Button>
                  )}

                  <Button
                    type="button"
                    variant="outlined"
                    disabled={isLoading}
                    onClick={handleUnsubscribe}
                    sx={{
                      ...secondaryButtonSx,
                      flex: { sm: 1 },
                      width: { xs: '100%', sm: 'auto' },
                    }}
                  >
                    {isLoading ? (
                      <CircularProgress
                        size={18}
                        color="inherit"
                        aria-label={notevayas.confirm.loadingAriaLabel}
                        sx={{ mr: 1 }}
                      />
                    ) : null}
                    {notevayas.confirm.unsubscribeLabel}
                  </Button>
                </Stack>

                <Typography
                  sx={{
                    fontSize: { xs: '0.8125rem', md: '0.875rem' },
                    lineHeight: 1.45,
                    color: secondaryTextColor,
                    mt: 2.5,
                  }}
                >
                  {notevayas.confirm.note}
                </Typography>
              </Box>
            </Fade>
          )}

          {viewState === 'done' && (
            <Fade in key="done" timeout={250}>
              <Box role="status" aria-live="polite">
                <Etiqueta texto={notevayas.done.eyebrow} />
                <Titular
                  ref={headingRef}
                  tabIndex={-1}
                  component="h1"
                  texto={notevayas.done.titleText}
                  acento={notevayas.done.titleAccent}
                  sx={titleSx}
                />
                <Typography
                  sx={{
                    fontSize: { xs: '0.96875rem', md: '1.0625rem' },
                    lineHeight: 1.55,
                    color: secondaryTextColor,
                    mt: 1.5,
                  }}
                >
                  {notevayas.done.description}
                </Typography>

                <Button
                  component={NextLink}
                  href={notevayas.done.ctaHref}
                  sx={{
                    ...primaryButtonSx,
                    mt: 3,
                    width: { xs: '100%', sm: 'auto' },
                  }}
                >
                  {notevayas.done.ctaLabel}
                </Button>
              </Box>
            </Fade>
          )}

          {viewState === 'invalid' && (
            <Fade in key="invalid" timeout={250}>
              <Box>
                <Etiqueta texto={notevayas.invalid.eyebrow} />
                <Titular
                  ref={headingRef}
                  tabIndex={-1}
                  component="h1"
                  texto={notevayas.invalid.titleText}
                  acento={notevayas.invalid.titleAccent}
                  sx={titleSx}
                />
                <Typography
                  sx={{
                    fontSize: { xs: '0.96875rem', md: '1.0625rem' },
                    lineHeight: 1.55,
                    color: secondaryTextColor,
                    mt: 1.5,
                  }}
                >
                  {notevayas.invalid.descriptionBeforeEmail}
                  <MuiLink
                    href={`mailto:${notevayas.invalid.email}`}
                    sx={{
                      color: accentColor,
                      fontWeight: 700,
                      textDecoration: 'underline',
                      '&.Mui-focusVisible, &:focus-visible': {
                        outline: '2px solid',
                        outlineColor: accentColor,
                        outlineOffset: 3,
                        borderRadius: '4px',
                      },
                    }}
                  >
                    {notevayas.invalid.email}
                  </MuiLink>
                  {notevayas.invalid.descriptionAfterEmail}
                </Typography>
              </Box>
            </Fade>
          )}

          {viewState === 'error' && (
            <Fade in key="error" timeout={250}>
              <Box role="status" aria-live="polite">
                <Etiqueta texto={notevayas.error.eyebrow} />
                <Titular
                  ref={headingRef}
                  tabIndex={-1}
                  component="h1"
                  texto={notevayas.error.titleText}
                  acento={notevayas.error.titleAccent}
                  sx={titleSx}
                />
                <Typography
                  sx={{
                    fontSize: { xs: '0.96875rem', md: '1.0625rem' },
                    lineHeight: 1.55,
                    color: secondaryTextColor,
                    mt: 1.5,
                  }}
                >
                  {notevayas.error.description}
                </Typography>

                <Button
                  type="button"
                  onClick={handleUnsubscribe}
                  sx={{
                    ...primaryButtonSx,
                    mt: 3,
                    width: { xs: '100%', sm: 'auto' },
                  }}
                >
                  {notevayas.error.retryLabel}
                </Button>
              </Box>
            </Fade>
          )}
        </TarjetaContenido>
      </Container>
    </Box>
  );
}
