'use client';

import { Box, Button, Stack, Typography } from '@mui/material';
import { alpha, darken, useTheme } from '@mui/material/styles';
import { siteContent } from '@/content/site';
import { formatGuidePrice, isPaymentMethodAvailable } from '@/lib/guidePayments';
import { brandColors, contenidoColors, contenidoTokens } from '@/theme/tokens';

interface GuidePaymentButtonsProps {
  align?: 'left' | 'center';
  surface?: 'default' | 'blue';
}

export default function GuidePaymentButtons({
  align = 'left',
  surface = 'default',
}: GuidePaymentButtonsProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { guia } = siteContent;

  const stripeEnabled = isPaymentMethodAvailable(guia.pagos.stripe);
  const mercadoPagoEnabled = isPaymentMethodAvailable(guia.pagos.mercadoPago);
  const hasAnyPayment = stripeEnabled || mercadoPagoEnabled;

  const isBlue = surface === 'blue';
  const isCentered = align === 'center';

  const priceColor = isBlue
    ? brandColors.secondary
    : isDark
      ? brandColors.secondary
      : brandColors.primary;

  const noteColor = isBlue
    ? alpha(brandColors.white, 0.86)
    : isDark
      ? contenidoTokens.derived.textoSecundarioOscuro
      : contenidoColors.grisTexto;

  const outlineColor = isBlue
    ? alpha(brandColors.white, 0.55)
    : isDark
      ? brandColors.secondary
      : brandColors.primary;

  const outlineTextColor = isBlue
    ? contenidoTokens.derived.superficieClara
    : isDark
      ? brandColors.secondary
      : brandColors.primary;

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: isCentered ? 'center' : { xs: 'stretch', sm: 'flex-start' },
        textAlign: isCentered ? 'center' : 'left',
      }}
    >
      <Typography
        component="p"
        sx={{
          fontFamily: contenidoTokens.fonts.display,
          fontSize: { xs: '2.25rem', md: '2.75rem' },
          lineHeight: 1.05,
          letterSpacing: '0.01em',
          color: priceColor,
          mb: 2,
        }}
      >
        {formatGuidePrice(guia.precio, guia.moneda)}
      </Typography>

      {hasAnyPayment && (
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.5}
          alignItems={{ xs: 'stretch', sm: 'center' }}
          justifyContent={isCentered ? 'center' : 'flex-start'}
          sx={{ width: '100%' }}
        >
          {stripeEnabled && (
            <Button
              component="a"
              href={guia.pagos.stripe.url}
              sx={{
                bgcolor: isBlue ? contenidoColors.tinta : brandColors.primary,
                color: contenidoTokens.derived.superficieClara,
                fontWeight: 800,
                fontSize: { xs: '1rem', md: '1.0625rem' },
                px: 3.25,
                py: { xs: 1.4, md: 1.65 },
                borderRadius: `${contenidoTokens.radii.boton}px`,
                width: { xs: '100%', sm: 'auto' },
                minWidth: { sm: 220 },
                boxShadow: 'none',
                textTransform: 'none',
                justifyContent: 'center',
                '&:hover': {
                  bgcolor: isBlue
                    ? contenidoColors.oscuro
                    : darken(brandColors.primary, 0.15),
                  boxShadow: 'none',
                },
                '&:focus-visible': {
                  outline: `2px solid ${
                    isBlue || isDark ? brandColors.secondary : brandColors.primary
                  }`,
                  outlineOffset: 2,
                },
              }}
            >
              {guia.header.primaryCta}
              <Box
                component="span"
                aria-hidden="true"
                sx={{ color: brandColors.secondary, ml: 1, fontWeight: 800 }}
              >
                →
              </Box>
            </Button>
          )}

          {mercadoPagoEnabled && (
            <Button
              component="a"
              href={guia.pagos.mercadoPago.url}
              variant="outlined"
              sx={{
                borderColor: outlineColor,
                color: outlineTextColor,
                fontWeight: 700,
                fontSize: { xs: '0.96875rem', md: '1rem' },
                px: 2.75,
                py: { xs: 1.35, md: 1.6 },
                borderRadius: `${contenidoTokens.radii.boton}px`,
                width: { xs: '100%', sm: 'auto' },
                textTransform: 'none',
                '&:hover': {
                  borderColor: isBlue ? brandColors.white : outlineColor,
                  bgcolor: alpha(
                    isBlue ? brandColors.white : outlineColor,
                    0.08
                  ),
                },
              }}
            >
              {guia.header.mercadoPagoCta}
            </Button>
          )}
        </Stack>
      )}

      {hasAnyPayment && (
        <Typography
          variant="caption"
          sx={{
            mt: 1.5,
            color: noteColor,
            fontSize: '0.84375rem',
            lineHeight: 1.5,
            maxWidth: 420,
          }}
        >
          {guia.header.paymentNote}
        </Typography>
      )}
    </Box>
  );
}
