'use client';

import React from 'react';
import Button, { type ButtonProps } from '@mui/material/Button';

export interface CtaButtonProps
  extends Omit<ButtonProps, 'variant' | 'color' | 'loading'> {
  /** Activa el estado de carga nativo de MUI 6.5 y deshabilita la interacción. */
  loading?: boolean;
  /** Texto opcional mientras carga (ej. "Guardando…"). Si se omite, muestra children. */
  loadingLabel?: string;
}

/**
 * Acción principal única por vista (`variant="contained"`, `color="primary"`).
 * No define colores, fuentes, radios ni textos fijos; todo proviene del tema y de las props.
 */
export default function CtaButton({
  loading = false,
  loadingLabel,
  loadingPosition = 'start',
  children,
  ...props
}: CtaButtonProps) {
  return (
    <Button
      variant="contained"
      color="primary"
      loading={Boolean(loading)}
      loadingPosition={loadingPosition}
      {...props}
    >
      {loading && loadingLabel ? loadingLabel : children}
    </Button>
  );
}
