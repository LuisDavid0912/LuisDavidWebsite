'use client';

import NextLink from 'next/link';
import { Box, Container, Fade, Link, Stack, Typography, useTheme } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { alpha } from '@mui/material/styles';
import SecondaryButton from '@/components/SecondaryButton';
import { siteContent } from '@/content/site';
import { alphaLevels, brandColors } from '@/theme/tokens';

export default function ThankYouContent() {
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';
  const { guia } = siteContent;

  const accentColor = isLight ? brandColors.primary : brandColors.secondary;
  const mutedText = isLight
    ? alpha(brandColors.black, alphaLevels.textSecondary)
    : alpha(brandColors.white, alphaLevels.textSecondary);

  return (
    <Box
      sx={{
        minHeight: '70vh',
        display: 'flex',
        alignItems: 'center',
        py: { xs: 8, md: 12 },
        px: { xs: 2.5, md: 4 },
      }}
    >
      <Container maxWidth="sm">
        <Fade in timeout={500}>
          <Stack spacing={3} alignItems="center" textAlign="center">
            <Box
              sx={{
                width: 80,
                height: 80,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: isLight
                  ? alpha(brandColors.primary, 0.1)
                  : alpha(brandColors.white, 0.92),
              }}
            >
              <CheckCircleIcon
                aria-hidden="true"
                sx={{
                  fontSize: 48,
                  color: 'primary.main',
                }}
              />
            </Box>

            <Typography
              variant="h1"
              component="h1"
              sx={{
                fontSize: { xs: '1.875rem', sm: '2.5rem' },
                fontWeight: 700,
                letterSpacing: '-0.025em',
                lineHeight: 1.15,
                color: 'text.primary',
              }}
            >
              {guia.gracias.title}
            </Typography>

            <Stack spacing={1.5} sx={{ maxWidth: 480 }}>
              {guia.gracias.paragraphs.map((paragraph) => (
                <Typography
                  key={paragraph}
                  variant="body1"
                  sx={{
                    color: mutedText,
                    fontSize: { xs: '1rem', md: '1.0625rem' },
                    lineHeight: 1.65,
                  }}
                >
                  {paragraph}
                </Typography>
              ))}
            </Stack>

            <SecondaryButton
              component="a"
              href={guia.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              color={isLight ? 'primary' : 'secondary'}
              sx={{ width: { xs: '100%', sm: 'auto' } }}
            >
              {guia.gracias.whatsappCta}
            </SecondaryButton>

            <Link
              component={NextLink}
              href={guia.gracias.homeHref}
              variant="body2"
              sx={{
                color: accentColor,
                fontWeight: 600,
                textDecoration: 'underline',
              }}
            >
              {guia.gracias.homeLabel}
            </Link>
          </Stack>
        </Fade>
      </Container>
    </Box>
  );
}
