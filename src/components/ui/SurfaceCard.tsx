'use client';

import React from 'react';
import ButtonBase from '@mui/material/ButtonBase';
import Paper from '@mui/material/Paper';
import type { SxProps, Theme } from '@mui/material/styles';

export interface SurfaceCardProps {
  children: React.ReactNode;
  /** Si se define, la tarjeta se vuelve interactiva (clicable con teclado y puntero). */
  onClick?: React.MouseEventHandler<HTMLElement>;
  /** Etiqueta accesible cuando la tarjeta es clicable. */
  ariaLabel?: string;
  disabled?: boolean;
  component?: React.ElementType;
  sx?: SxProps<Theme>;
}

/**
 * Superficie con borde del tema (`Paper variant="outlined"`), sin sombra.
 * Cuando recibe `onClick`, renderiza `ButtonBase` para ofrecer foco visible por teclado (`:focus-visible`).
 */
export default function SurfaceCard({
  children,
  onClick,
  ariaLabel,
  disabled = false,
  component = 'div',
  sx,
}: SurfaceCardProps) {
  if (onClick) {
    return (
      <Paper
        variant="outlined"
        component={ButtonBase}
        onClick={onClick}
        disabled={disabled}
        aria-label={ariaLabel}
        focusRipple
        sx={[
          {
            display: 'block',
            width: '100%',
            textAlign: 'left',
            p: { xs: 2, sm: 2.5 },
            '@media (hover: hover) and (pointer: fine)': {
              '&:hover': {
                borderColor: 'text.primary',
              },
            },
            '&.Mui-focusVisible, &:focus-visible': {
              outline: '2px solid',
              outlineColor: 'primary.main',
              outlineOffset: 2,
            },
          },
          ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
        ]}
      >
        {children}
      </Paper>
    );
  }

  return (
    <Paper
      variant="outlined"
      component={component}
      sx={[
        {
          p: { xs: 2, sm: 2.5 },
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {children}
    </Paper>
  );
}
