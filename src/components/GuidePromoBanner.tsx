'use client';

import NextLink from 'next/link';
import { Box, Chip, Paper, Stack, Typography, useTheme } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { alpha } from '@mui/material/styles';
import PrimaryButton from '@/components/PrimaryButton';
import { Kicker } from '@/components/editorial/primitives';
import { siteContent } from '@/content/site';
import { formatGuidePrice } from '@/lib/guidePayments';
import { alphaLevels, brandColors } from '@/theme/tokens';

export default function GuidePromoBanner() {
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';
  const { guia } = siteContent;

  if (!guia.visible) {
    return null;
  }

  const accentColor = isLight ? brandColors.primary : brandColors.secondary;
  const mutedText = isLight
    ? alpha(brandColors.black, alphaLevels.textSecondary)
    : alpha(brandColors.white, alphaLevels.textSecondary);

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 3, sm: 4 },
        borderRadius: 3,
        bgcolor: alpha(brandColors.primary, isLight ? 0.06 : 0.16),
        border: 1,
        borderColor: alpha(accentColor, isLight ? 0.22 : 0.35),
      }}
    >
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={{ xs: 3, md: 4 }}
        alignItems={{ xs: 'stretch', md: 'center' }}
        justifyContent="space-between"
      >
        <Box sx={{ maxWidth: 640 }}>
          <Stack direction="row" spacing={1.5} alignItems="center" flexWrap="wrap" useFlexGap sx={{ mb: 1.5 }}>
            <Kicker color={accentColor} mono>
              {guia.resourcesBanner.eyebrow}
            </Kicker>
            <Chip
              label={formatGuidePrice(guia.precio, guia.moneda)}
              size="small"
              sx={{
                fontWeight: 700,
                fontSize: '0.8125rem',
                bgcolor: alpha(accentColor, isLight ? 0.12 : 0.2),
                color: accentColor,
              }}
            />
          </Stack>

          <Typography
            variant="h3"
            component="h2"
            sx={{
              fontSize: { xs: '1.375rem', sm: '1.625rem', md: '1.875rem' },
              fontWeight: 700,
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              color: 'text.primary',
              mb: 1,
            }}
          >
            {guia.resourcesBanner.title}
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: mutedText,
              fontSize: { xs: '0.95rem', md: '1rem' },
              lineHeight: 1.6,
            }}
          >
            {guia.resourcesBanner.description}
          </Typography>
        </Box>

        <Box sx={{ flexShrink: 0 }}>
          <PrimaryButton
            component={NextLink}
            href={guia.resourcesBanner.href}
            endIcon={<ArrowForwardIcon />}
            sx={{ width: { xs: '100%', md: 'auto' } }}
          >
            {guia.resourcesBanner.ctaLabel}
          </PrimaryButton>
        </Box>
      </Stack>
    </Paper>
  );
}
