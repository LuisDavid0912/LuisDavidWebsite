'use client';

import { Box, Stack, Typography, useTheme } from '@mui/material';
import { alpha } from '@mui/material/styles';
import PrimaryButton from '@/components/PrimaryButton';
import SecondaryButton from '@/components/SecondaryButton';
import { siteContent } from '@/content/site';
import { formatGuidePrice, isPaymentMethodAvailable } from '@/lib/guidePayments';
import { alphaLevels, brandColors } from '@/theme/tokens';

interface GuidePaymentButtonsProps {
  align?: 'left' | 'center';
}

export default function GuidePaymentButtons({ align = 'left' }: GuidePaymentButtonsProps) {
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';
  const { guia } = siteContent;

  const stripeEnabled = isPaymentMethodAvailable(guia.pagos.stripe);
  const mercadoPagoEnabled = isPaymentMethodAvailable(guia.pagos.mercadoPago);
  const hasAnyPayment = stripeEnabled || mercadoPagoEnabled;

  const priceColor = isLight ? brandColors.primary : brandColors.secondary;
  const noteColor = isLight
    ? alpha(brandColors.black, alphaLevels.textSecondary)
    : alpha(brandColors.white, alphaLevels.textSecondary);

  const isCentered = align === 'center';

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
          fontSize: { xs: '2rem', sm: '2.25rem', md: '2.5rem' },
          fontWeight: 700,
          letterSpacing: '-0.03em',
          lineHeight: 1.1,
          color: priceColor,
          mb: 2.5,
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
            <PrimaryButton
              component="a"
              href={guia.pagos.stripe.url}
              sx={{
                width: { xs: '100%', sm: 'auto' },
                minWidth: { sm: 220 },
              }}
            >
              {guia.header.primaryCta}
            </PrimaryButton>
          )}

          {mercadoPagoEnabled && (
            <SecondaryButton
              component="a"
              href={guia.pagos.mercadoPago.url}
              color={isLight ? 'primary' : 'secondary'}
              sx={{
                width: { xs: '100%', sm: 'auto' },
              }}
            >
              {guia.header.mercadoPagoCta}
            </SecondaryButton>
          )}
        </Stack>
      )}

      {hasAnyPayment && (
        <Typography
          variant="caption"
          sx={{
            mt: 1.5,
            color: noteColor,
            fontSize: '0.8125rem',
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
