'use client';

import { useState, FormEvent } from 'react';
import {
  Box,
  TextField,
  Stack,
  Typography,
  Alert,
  CircularProgress,
  Collapse,
  Button,
} from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import { useTheme } from '@mui/material/styles';
import PrimaryButton from '@/components/PrimaryButton';
import { siteContent } from '@/content/site';
import { submitLead } from '@/services/leadCapture';
import { brandColors, contenidoColors, contenidoTokens } from '@/theme/tokens';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

interface FieldErrors {
  name?: string;
  email?: string;
}

// Stricter email regex (matches the one used in the service layer).
const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

// sessionStorage key used to prevent resubmission within the same session.
const SESSION_SUBMIT_KEY = 'ldm_lead_submitted';

interface LeadCaptureFormProps {
  /** 'default' = vertical stacked; 'compact' = inline row on md+; 'contact' = contact page with message field */
  variant?: 'default' | 'compact' | 'contact';
  /** Resource slug — when set, form acts as resource gate */
  resourceSlug?: string;
  /** Download URL shown on success when resourceSlug is set */
  downloadUrl?: string;
  /** Override button label */
  buttonLabel?: string;
  /** Override success message */
  successMessage?: string;
  /** Override lead source sent to webhook */
  source?: string;
  /** Override form aria-label */
  ariaLabel?: string;
  /** Override disclaimer below submit button */
  disclaimer?: string;
  /** Callback fired when form succeeds (for closing dialogs, etc.) */
  onSuccess?: () => void;
}

export default function LeadCaptureForm({
  variant = 'default',
  resourceSlug,
  downloadUrl,
  buttonLabel,
  successMessage,
  source,
  ariaLabel: customAriaLabel,
  disclaimer: customDisclaimer,
  onSuccess,
}: LeadCaptureFormProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { newsletter, resources, contact } = siteContent;

  const inputBg = isDark
    ? contenidoColors.oscuro
    : contenidoTokens.derived.superficieClara;
  const inputText = isDark ? brandColors.white : contenidoColors.tinta;
  const inputBorder = isDark
    ? contenidoTokens.derived.bordeOscuroSutil
    : contenidoColors.borde;
  const focusBorder = isDark ? brandColors.secondary : brandColors.primary;
  const labelColor = isDark ? brandColors.white : contenidoColors.tinta;

  const fieldSx = {
    '& .MuiOutlinedInput-root': {
      bgcolor: inputBg,
      color: inputText,
      borderRadius: '12px',
      '& fieldset': {
        borderColor: inputBorder,
      },
      '&:hover fieldset': {
        borderColor: focusBorder,
      },
      '&.Mui-focused fieldset': {
        borderColor: focusBorder,
        borderWidth: 2,
      },
    },
    '& input:-webkit-autofill, & input:-webkit-autofill:hover, & input:-webkit-autofill:focus, & textarea:-webkit-autofill':
      {
        WebkitBoxShadow: `0 0 0 100px ${inputBg} inset`,
        boxShadow: `0 0 0 100px ${inputBg} inset`,
        WebkitTextFillColor: inputText,
        caretColor: inputText,
        borderRadius: '12px',
        transition: 'background-color 9999s ease-out 0s',
      },
  } as const;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [hp, setHp] = useState(''); // Honeypot — must stay empty for real users.
  const [status, setStatus] = useState<FormStatus>('idle');
  const [resultMessage, setResultMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const isResource = Boolean(resourceSlug);
  const isContact = variant === 'contact';
  const isCompact = variant === 'compact';

  // Resolve labels based on variant
  const resolvedButtonLabel = buttonLabel
    ?? (isContact ? contact.form.buttonLabel : isResource ? resources.form.buttonLabel : newsletter.buttonLabel);
  const resolvedSuccessMsg = successMessage
    ?? (isContact ? contact.form.successMessage : isResource ? resources.form.successMessage : newsletter.successMessage);

  const nameLabel = isContact ? contact.form.nameLabel : newsletter.nameLabel;
  const namePlaceholder = isContact ? contact.form.namePlaceholder : newsletter.namePlaceholder;
  const emailLabel = isContact ? contact.form.emailLabel : newsletter.emailLabel;
  const emailPlaceholder = isContact ? contact.form.emailPlaceholder : newsletter.emailPlaceholder;
  const disclaimer =
    customDisclaimer ?? (isContact ? contact.form.disclaimer : newsletter.disclaimer);

  const validationMessages = isContact ? contact.form.validation : newsletter.validation;

  const validate = (): boolean => {
    const errors: FieldErrors = {};

    if (!name.trim()) {
      errors.name = validationMessages.nameRequired;
    } else if (name.trim().length < 2) {
      errors.name = validationMessages.nameMin;
    }

    if (!email.trim()) {
      errors.email = validationMessages.emailRequired;
    } else if (!EMAIL_REGEX.test(email.trim())) {
      errors.email = validationMessages.emailInvalid;
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validate()) return;

    // Bot trap — if filled, silently pretend success.
    if (hp.trim().length > 0) {
      setStatus('success');
      setResultMessage(resolvedSuccessMsg);
      onSuccess?.();
      return;
    }

    // Anti-duplicate guard for the same session (per email + variant + source).
    const sessionKey = `${SESSION_SUBMIT_KEY}:${variant}:${resourceSlug ?? ''}:${source ?? ''}:${email.trim().toLowerCase()}`;
    if (typeof window !== 'undefined') {
      try {
        if (window.sessionStorage.getItem(sessionKey)) {
          setStatus('success');
          setResultMessage(resolvedSuccessMsg);
          onSuccess?.();
          return;
        }
      } catch {
        // sessionStorage may be unavailable (private mode); fall through.
      }
    }

    setStatus('loading');
    setResultMessage('');

    const result = await submitLead({
      name: name.trim(),
      email: email.trim(),
      hp,
      ...(source ? { source } : {}),
      ...(resourceSlug ? { resource: resourceSlug } : {}),
      ...(isContact && message.trim() ? { message: message.trim() } : {}),
    });

    if (result.ok) {
      setStatus('success');
      setResultMessage(resolvedSuccessMsg);
      setName('');
      setEmail('');
      setMessage('');
      setHp('');
      setFieldErrors({});
      if (typeof window !== 'undefined') {
        try {
          window.sessionStorage.setItem(sessionKey, '1');
        } catch {
          /* ignore */
        }
      }
      onSuccess?.();
    } else {
      setStatus('error');
      setResultMessage(result.message);
    }
  };

  // If success, show the success message + optional download button
  if (status === 'success') {
    return (
      <Collapse in>
        <Stack
          spacing={2}
          alignItems="center"
          sx={{
            maxWidth: 600,
            mx: isCompact ? undefined : 'auto',
          }}
        >
          <Alert
            severity="success"
            sx={{ width: '100%', fontSize: { xs: '0.875rem', md: '1rem' } }}
          >
            {resultMessage}
          </Alert>

          {isResource && downloadUrl && downloadUrl !== '#' && (
            <Button
              variant="contained"
              color="primary"
              size="large"
              startIcon={<DownloadIcon />}
              href={downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              sx={{ textTransform: 'none', fontWeight: 600 }}
            >
              {resources.form.downloadButtonLabel}
            </Button>
          )}
        </Stack>
      </Collapse>
    );
  }

  const idSuffix = [
    resourceSlug ? `-${resourceSlug}` : '',
    isContact ? '-contact' : '',
    source ? `-${source}` : '',
  ].join('');
  const nameId = `lead-name${idSuffix}`;
  const emailId = `lead-email${idSuffix}`;
  const messageId = 'lead-message-contact';

  const ariaLabel =
    customAriaLabel ??
    (isContact
      ? 'Formulario de contacto'
      : isResource
        ? 'Formulario para descargar recurso'
        : 'Formulario de suscripción a newsletter');

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      noValidate
      aria-label={ariaLabel}
      sx={{
        maxWidth: isCompact ? undefined : 600,
        mx: isCompact ? undefined : 'auto',
        width: '100%',
      }}
    >
      {/* Error alert */}
      <Collapse in={status === 'error'}>
        <Alert
          severity="error"
          sx={{ mb: 2, fontSize: { xs: '0.875rem', md: '1rem' } }}
          onClose={() => {
            setStatus('idle');
            setResultMessage('');
          }}
        >
          {resultMessage}
        </Alert>
      </Collapse>

      {/* Honeypot field (hidden from users, catches bots).
          Real users never fill this; if it has a value at submit time we drop the request. */}
      <Box
        sx={{
          position: 'absolute',
          left: '-9999px',
          opacity: 0,
          height: 0,
          overflow: 'hidden',
        }}
        aria-hidden="true"
      >
        <TextField
          name="website"
          value={hp}
          onChange={(e) => setHp(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          inputProps={{
            tabIndex: -1,
            'aria-hidden': true,
          }}
        />
      </Box>

      {/* Form fields */}
      <Stack
        direction={isCompact ? { xs: 'column', md: 'row' } : 'column'}
        spacing={2}
        alignItems={isCompact ? { md: 'flex-start' } : undefined}
      >
        <Box sx={{ flex: isCompact ? 1 : undefined, width: '100%' }}>
          <Typography
            component="label"
            htmlFor={nameId}
            sx={{
              display: 'block',
              mb: 0.75,
              fontSize: '0.875rem',
              fontWeight: 600,
              lineHeight: 1.3,
              color: fieldErrors.name ? contenidoColors.rojoAlerta : labelColor,
            }}
          >
            {nameLabel}
          </Typography>
          <TextField
            id={nameId}
            name="name"
            hiddenLabel
            placeholder={namePlaceholder}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (fieldErrors.name) {
                setFieldErrors((prev) => ({ ...prev, name: undefined }));
              }
            }}
            error={Boolean(fieldErrors.name)}
            helperText={fieldErrors.name}
            disabled={status === 'loading'}
            fullWidth
            size="medium"
            inputProps={{
              'aria-describedby': fieldErrors.name ? `lead-name-error${idSuffix}` : undefined,
              autoComplete: 'given-name',
            }}
            sx={fieldSx}
          />
        </Box>

        <Box sx={{ flex: isCompact ? 1 : undefined, width: '100%' }}>
          <Typography
            component="label"
            htmlFor={emailId}
            sx={{
              display: 'block',
              mb: 0.75,
              fontSize: '0.875rem',
              fontWeight: 600,
              lineHeight: 1.3,
              color: fieldErrors.email ? contenidoColors.rojoAlerta : labelColor,
            }}
          >
            {emailLabel}
          </Typography>
          <TextField
            id={emailId}
            name="email"
            type="email"
            hiddenLabel
            placeholder={emailPlaceholder}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldErrors.email) {
                setFieldErrors((prev) => ({ ...prev, email: undefined }));
              }
            }}
            error={Boolean(fieldErrors.email)}
            helperText={fieldErrors.email}
            disabled={status === 'loading'}
            fullWidth
            size="medium"
            inputProps={{
              'aria-describedby': fieldErrors.email ? `lead-email-error${idSuffix}` : undefined,
              autoComplete: 'email',
            }}
            sx={fieldSx}
          />
        </Box>

        {/* Message field for contact variant */}
        {isContact && (
          <Box sx={{ width: '100%' }}>
            <Typography
              component="label"
              htmlFor={messageId}
              sx={{
                display: 'block',
                mb: 0.75,
                fontSize: '0.875rem',
                fontWeight: 600,
                lineHeight: 1.3,
                color: labelColor,
              }}
            >
              {contact.form.messageLabel}
            </Typography>
            <TextField
              id={messageId}
              name="message"
              hiddenLabel
              placeholder={contact.form.messagePlaceholder}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={status === 'loading'}
              fullWidth
              multiline
              rows={2}
              size="medium"
              inputProps={{
                autoComplete: 'off',
              }}
              sx={fieldSx}
            />
          </Box>
        )}

        <PrimaryButton
          type="submit"
          disabled={status === 'loading'}
          fullWidth={!isCompact}
          sx={{
            mt: isCompact ? { xs: 0.5, md: '25px' } : undefined,
            minWidth: isCompact ? { xs: '100%', md: 200 } : undefined,
            height: { md: isCompact ? 56 : undefined },
          }}
        >
          {status === 'loading' ? (
            <CircularProgress
              size={24}
              color="inherit"
              aria-label="Enviando..."
            />
          ) : (
            resolvedButtonLabel
          )}
        </PrimaryButton>
      </Stack>

      {/* Disclaimer */}
      {disclaimer ? (
        <Typography
          variant="body2"
          sx={{
            mt: 2,
            color: isContact
              ? isDark
                ? contenidoTokens.derived.textoSecundarioOscuro
                : contenidoColors.grisTexto
              : 'text.secondary',
            textAlign: isCompact ? { xs: 'center', md: 'left' } : 'center',
            fontSize: isContact
              ? { xs: '0.8125rem', md: '0.875rem' }
              : { xs: '0.75rem', md: '0.8125rem' },
            lineHeight: isContact ? 1.45 : undefined,
          }}
        >
          {disclaimer}
        </Typography>
      ) : null}
    </Box>
  );
}
