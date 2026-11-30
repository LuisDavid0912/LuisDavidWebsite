'use client';

import React from 'react';
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';
import Button from '@mui/material/Button';
import Collapse from '@mui/material/Collapse';
import ErrorOutlineOutlinedIcon from '@mui/icons-material/ErrorOutlineOutlined';

interface InlineNoticeBaseProps {
  /** Controla la animación Collapse (180 ms). Por defecto true. */
  open?: boolean;
  severity: 'error' | 'warning' | 'info' | 'success';
  title?: string;
  /** Mensaje de una línea. */
  message: string;
  /** Texto del botón de acción opcional (ej. "Reintentar"). */
  actionLabel?: string;
  onAction?: () => void;
}

type InlineNoticeCloseProps =
  | {
      onClose: () => void;
      /** aria-label obligatorio cuando onClose está presente para evitar "Close" en inglés. */
      closeAriaLabel: string;
    }
  | {
      onClose?: undefined;
      closeAriaLabel?: never;
    };

export type InlineNoticeProps = InlineNoticeBaseProps & InlineNoticeCloseProps;

/**
 * Aviso en línea con transición Collapse (180 ms), título opcional y acción opcional.
 * Asigna role="alert" para error y warning, y role="status" para success e info.
 */
export default function InlineNotice({
  open = true,
  severity,
  title,
  message,
  actionLabel,
  onAction,
  onClose,
  closeAriaLabel,
}: InlineNoticeProps) {
  const role = severity === 'error' || severity === 'warning' ? 'alert' : 'status';

  const actionNode =
    actionLabel && onAction ? (
      <Button color="inherit" size="small" onClick={onAction}>
        {actionLabel}
      </Button>
    ) : undefined;

  return (
    <Collapse in={open} timeout={180} unmountOnExit>
      <Alert
        severity={severity}
        role={role}
        icon={severity === 'error' ? <ErrorOutlineOutlinedIcon fontSize="inherit" /> : undefined}
        action={actionNode}
        onClose={onClose}
        closeText={closeAriaLabel}
      >
        {title && <AlertTitle>{title}</AlertTitle>}
        {message}
      </Alert>
    </Collapse>
  );
}
