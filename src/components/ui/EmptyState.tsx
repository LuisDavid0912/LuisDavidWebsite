'use client';

import React from 'react';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CtaButton from './CtaButton';
import SurfaceCard from './SurfaceCard';

export interface EmptyStateProps {
  title: string;
  /** Una sola línea de explicación. */
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  actionDisabled?: boolean;
  /**
   * Por defecto renderiza `CtaButton` (`primary`).
   * Usa `'secondary'` (`outlined`) cuando ya existe otra acción principal en la misma vista.
   */
  actionVariant?: 'primary' | 'secondary';
}

/**
 * Estado vacío sobrio, sin ilustraciones ni íconos decorativos:
 * título, una línea de explicación y una acción opcional.
 */
export default function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  actionDisabled = false,
  actionVariant = 'primary',
}: EmptyStateProps) {
  const showAction = Boolean(actionLabel && onAction);

  return (
    <SurfaceCard sx={{ p: { xs: 3, sm: 4 }, textAlign: 'center' }}>
      <Stack spacing={1} sx={{ alignItems: 'center' }}>
        <Typography variant="h6" component="h3">
          {title}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ maxWidth: 480, mb: showAction ? 1.5 : 0 }}
        >
          {description}
        </Typography>
        {showAction &&
          (actionVariant === 'secondary' ? (
            <Button
              variant="outlined"
              disabled={actionDisabled}
              onClick={onAction}
              sx={{ width: { xs: '100%', sm: 'auto' } }}
            >
              {actionLabel}
            </Button>
          ) : (
            <CtaButton
              disabled={actionDisabled}
              onClick={onAction}
              sx={{ width: { xs: '100%', sm: 'auto' } }}
            >
              {actionLabel}
            </CtaButton>
          ))}
      </Stack>
    </SurfaceCard>
  );
}
