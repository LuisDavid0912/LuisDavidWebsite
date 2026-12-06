'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Box,
  Button,
  Collapse,
  Fade,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material';
import { darken, lighten, useTheme } from '@mui/material/styles';
import { siteContent } from '@/content/site';
import { brandColors, contenidoColors, contenidoTokens } from '@/theme/tokens';

const CAL_EMBED_SCRIPT_URL = 'https://app.cal.com/embed/embed.js';
const CAL_ORIGIN = 'https://app.cal.com';
const CAL_DIRECT_BASE_URL = 'https://cal.com/';
const LOAD_TIMEOUT_MS = 10_000;

let calInstanceCounter = 0;

interface CalInlineConfig {
  elementOrSelector: HTMLElement | string;
  calLink: string;
  config?: {
    layout?: string;
    theme?: 'light' | 'dark';
  };
}

interface CalUiConfig {
  theme: 'light' | 'dark';
  layout: 'month_view';
  hideEventTypeDetails: boolean;
  cssVarsPerTheme: {
    light: Record<string, string>;
    dark: Record<string, string>;
  };
}

interface CalEventConfig {
  action: 'linkReady' | 'linkFailed';
  callback: () => void;
}

interface CalQueueFn {
  (...args: unknown[]): void;
  q?: unknown[][];
}

interface CalGlobalFn extends CalQueueFn {
  ns?: Record<string, CalQueueFn>;
  loaded?: boolean;
}

declare global {
  interface Window {
    Cal?: CalGlobalFn;
  }
}

export interface CalBookingProps {
  calLink: string;
}

function buildCalUiConfig(mode: 'light' | 'dark'): CalUiConfig {
  return {
    theme: mode,
    layout: 'month_view',
    hideEventTypeDetails: false,
    cssVarsPerTheme: {
      light: {
        'cal-brand': brandColors.primary,
        'cal-brand-emphasis': darken(brandColors.primary, 0.15),
        'cal-brand-text': contenidoTokens.derived.superficieClara,
        'cal-brand-accent': contenidoTokens.derived.superficieClara,
        'cal-bg': contenidoTokens.derived.superficieClara,
        'cal-bg-subtle': brandColors.white,
        'cal-bg-emphasis': contenidoTokens.derived.pildoraGris,
        'cal-text': contenidoColors.tinta,
        'cal-text-emphasis': brandColors.black,
        'cal-text-subtle': contenidoColors.grisTexto,
        'cal-border': contenidoColors.borde,
        'cal-border-subtle': contenidoColors.borde,
        'cal-border-booker': contenidoColors.borde,
      },
      dark: {
        'cal-brand': brandColors.secondary,
        'cal-brand-emphasis': darken(brandColors.secondary, 0.12),
        'cal-brand-text': brandColors.black,
        'cal-brand-accent': brandColors.black,
        'cal-bg': contenidoColors.oscuro,
        'cal-bg-subtle': contenidoColors.tinta,
        'cal-bg-emphasis': lighten(contenidoColors.oscuro, 0.08),
        'cal-text': brandColors.white,
        'cal-text-emphasis': contenidoTokens.derived.superficieClara,
        'cal-text-subtle': darken(brandColors.white, 0.22),
        'cal-border': lighten(contenidoColors.oscuro, 0.14),
        'cal-border-subtle': lighten(contenidoColors.oscuro, 0.1),
        'cal-border-booker': lighten(contenidoColors.oscuro, 0.14),
      },
    },
  };
}

function ensureCalQueue(): CalGlobalFn {
  if (typeof window.Cal === 'function') {
    return window.Cal;
  }

  const pushToQueue = (target: CalQueueFn, args: unknown[]) => {
    if (!target.q) {
      target.q = [];
    }
    target.q.push(args);
  };

  const cal: CalGlobalFn = function (...args: unknown[]) {
    if (!cal.loaded) {
      cal.ns = cal.ns ?? {};
      cal.q = cal.q ?? [];
      cal.loaded = true;
    }

    if (args[0] === 'init') {
      const namespace = args[1];
      const api: CalQueueFn = function (...nsArgs: unknown[]) {
        pushToQueue(api, nsArgs);
      };
      api.q = [];

      if (typeof namespace === 'string') {
        cal.ns = cal.ns ?? {};
        cal.ns[namespace] = cal.ns[namespace] ?? api;
        pushToQueue(cal.ns[namespace], args);
        pushToQueue(cal, ['initNamespace', namespace]);
      } else {
        pushToQueue(cal, args);
      }
      return;
    }

    pushToQueue(cal, args);
  };

  cal.ns = {};
  cal.q = [];
  window.Cal = cal;
  return cal;
}

function attachCalScript(onScriptError: () => void): () => void {
  const existingScript = document.querySelector<HTMLScriptElement>(
    `script[src="${CAL_EMBED_SCRIPT_URL}"]`
  );

  if (existingScript) {
    if (existingScript.dataset.calFailed === 'true') {
      onScriptError();
      return () => undefined;
    }
    existingScript.addEventListener('error', onScriptError);
    return () => {
      existingScript.removeEventListener('error', onScriptError);
    };
  }

  const script = document.createElement('script');
  script.src = CAL_EMBED_SCRIPT_URL;
  script.async = true;

  const handleError = () => {
    script.dataset.calFailed = 'true';
    onScriptError();
  };

  script.addEventListener('error', handleError);
  document.head.appendChild(script);

  return () => {
    script.removeEventListener('error', handleError);
  };
}

export default function CalBooking({ calLink }: CalBookingProps) {
  const theme = useTheme();
  const mode: 'light' | 'dark' =
    theme.palette.mode === 'dark' ? 'dark' : 'light';
  const isDark = mode === 'dark';

  const hostRef = useRef<HTMLDivElement | null>(null);

  const [isReady, setIsReady] = useState(false);
  const [showFallback, setShowFallback] = useState(false);

  const { sesion } = siteContent;
  const openCopy = sesion.action.open;
  const accentColor = isDark ? brandColors.secondary : brandColors.primary;
  const secondaryTextColor = isDark
    ? contenidoTokens.derived.textoSecundarioOscuro
    : contenidoColors.grisTexto;
  const directUrl = `${CAL_DIRECT_BASE_URL}${calLink.replace(/^\/+/, '')}`;

  useEffect(() => {
    const container = hostRef.current;
    if (!container) {
      return;
    }

    let active = true;
    setIsReady(false);
    setShowFallback(false);

    const mountEl = document.createElement('div');
    mountEl.style.width = '100%';
    mountEl.style.maxWidth = '100%';
    container.replaceChildren(mountEl);

    const namespace = `diagnostico-${mode}-${++calInstanceCounter}`;

    const cal = ensureCalQueue();
    const detachScriptListener = attachCalScript(() => {
      if (active) {
        setShowFallback(true);
      }
    });

    const timeoutId = window.setTimeout(() => {
      if (active) {
        setShowFallback(true);
      }
    }, LOAD_TIMEOUT_MS);

    cal('init', namespace, { origin: CAL_ORIGIN });

    const nsApi = cal.ns?.[namespace];
    if (nsApi) {
      const inlineConfig: CalInlineConfig = {
        elementOrSelector: mountEl,
        calLink,
        config: {
          layout: 'month_view',
          theme: mode,
        },
      };
      nsApi('inline', inlineConfig);
      nsApi('ui', buildCalUiConfig(mode));

      const onReady: CalEventConfig = {
        action: 'linkReady',
        callback: () => {
          if (!active) return;
          window.clearTimeout(timeoutId);
          setIsReady(true);
          setShowFallback(false);
        },
      };
      const onFailed: CalEventConfig = {
        action: 'linkFailed',
        callback: () => {
          if (!active) return;
          window.clearTimeout(timeoutId);
          setShowFallback(true);
        },
      };

      nsApi('on', onReady);
      nsApi('on', onFailed);
    }

    return () => {
      active = false;
      window.clearTimeout(timeoutId);
      detachScriptListener();
      mountEl.remove();
      container.replaceChildren();
    };
  }, [calLink, mode]);

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        maxWidth: '100%',
        minWidth: 0,
        overflowX: 'hidden',
      }}
    >
      <Collapse in={showFallback && !isReady} unmountOnExit>
        <Box
          sx={{
            p: { xs: 2, sm: 3, md: 4 },
            textAlign: { xs: 'left', sm: 'center' },
          }}
        >
          <Typography
            sx={{
              fontSize: { xs: '0.96875rem', md: '1.0625rem' },
              lineHeight: 1.55,
              color: secondaryTextColor,
              maxWidth: 520,
              mx: { sm: 'auto' },
            }}
          >
            {openCopy.timeoutFallbackMessage}
          </Typography>

          <Button
            component="a"
            href={directUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={openCopy.timeoutFallbackAriaLabel}
            sx={{
              mt: 2.25,
              bgcolor: brandColors.primary,
              color: contenidoTokens.derived.superficieClara,
              fontWeight: 800,
              fontSize: { xs: '1rem', md: '1.0625rem' },
              px: 3.25,
              py: { xs: 1.4, md: 1.65 },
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
            {openCopy.timeoutFallbackCtaLabel}
            <Box
              component="span"
              aria-hidden="true"
              sx={{ color: brandColors.secondary, ml: 1, fontWeight: 800 }}
            >
              →
            </Box>
          </Button>
        </Box>
      </Collapse>

      <Box
        sx={{
          position: 'relative',
          width: '100%',
          maxWidth: '100%',
          minWidth: 0,
          minHeight: isReady
            ? 'auto'
            : showFallback
              ? 0
              : { xs: 540, md: 600 },
          overflow: isReady ? 'visible' : 'hidden',
        }}
      >
        <Fade in={!isReady && !showFallback} unmountOnExit>
          <Box
            role="status"
            aria-label={openCopy.loadingLabel}
            sx={{
              position: 'absolute',
              inset: 0,
              zIndex: 1,
              p: { xs: 1.5, md: 2.5 },
              bgcolor: isDark
                ? contenidoColors.oscuro
                : contenidoTokens.derived.superficieClara,
            }}
          >
            <Stack spacing={2}>
              <Skeleton variant="rounded" width="48%" height={32} />
              <Skeleton variant="rounded" width="76%" height={20} />
              <Skeleton
                variant="rounded"
                width="100%"
                sx={{
                  height: { xs: 420, md: 480 },
                  borderRadius: `${contenidoTokens.radii.burbuja}px`,
                }}
              />
            </Stack>
          </Box>
        </Fade>

        <Fade in={isReady} timeout={250}>
          <Box
            ref={hostRef}
            data-testid="cal-booking-host"
            sx={{
              width: '100%',
              maxWidth: '100%',
              minWidth: 0,
              height: showFallback && !isReady ? 0 : 'auto',
              pointerEvents: isReady ? 'auto' : 'none',
              '& iframe': {
                width: '100% !important',
                maxWidth: '100% !important',
                border: 0,
                display: 'block',
              },
            }}
          />
        </Fade>
      </Box>
    </Box>
  );
}
