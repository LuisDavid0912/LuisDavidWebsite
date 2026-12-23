'use client';

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from 'react';
import NextLink from 'next/link';
import {
  Box,
  Button,
  Container,
  Link as MuiLink,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { alpha, keyframes, useTheme } from '@mui/material/styles';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import {
  BloqueOscuro,
  Etiqueta,
  TarjetaContenido,
  Titular,
} from '@/components/contenido';
import CtaButton from '@/components/ui/CtaButton';
import InlineNotice from '@/components/ui/InlineNotice';
import SectionHeader from '@/components/ui/SectionHeader';
import { siteContent } from '@/content/site';
import { submitLead } from '@/services/leadCapture';
import { brandColors, contenidoColors, contenidoTokens } from '@/theme/tokens';

// ---------------------------------------------------------------------------
// Types & Constants
// ---------------------------------------------------------------------------

type SurveyPhase = 'questions' | 'results';
type FormStatus = 'idle' | 'loading' | 'success' | 'error';
type ResultLevel = (typeof siteContent.diagnostic.results)[number]['level'];

interface NextStepLink {
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
}

interface NextStepContent {
  readonly title: string;
  readonly description: string;
  readonly primaryButton: {
    readonly label: string;
    readonly href: string;
  };
  readonly secondaryLink?: NextStepLink;
}

interface SubmittedRecipient {
  readonly firstName: string;
  readonly email: string;
}

export interface DiagnosticSurveyHandle {
  focusCurrentHeading: () => void;
}

// Stricter email regex (matches the one used in the service layer).
const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

// sessionStorage key used to prevent resubmission within the same session.
const SESSION_DIAG_KEY = 'ldm_diag_submitted';

const AUTO_ADVANCE_DELAY_MS = 300;
const STICKY_HEADER_CLEARANCE_PX = 76;

const stepEnter = keyframes`
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

function formatTemplate(
  template: string,
  values: Record<string, string | number>,
): string {
  return Object.entries(values).reduce(
    (acc, [key, value]) => acc.replaceAll(`{${key}}`, String(value)),
    template,
  );
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function resolveNextStep(
  level: ResultLevel,
  guiaVisible: boolean,
): NextStepContent {
  const { nextSteps } = siteContent.diagnostic;

  if (level === 'developing') {
    return guiaVisible ? nextSteps.developing : nextSteps.developing.fallbackWhenGuiaHidden;
  }

  const entry: NextStepContent = nextSteps[level];
  if (!guiaVisible && entry.secondaryLink?.href === '/guia/') {
    return {
      title: entry.title,
      description: entry.description,
      primaryButton: entry.primaryButton,
    };
  }

  return entry;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

const DiagnosticSurvey = forwardRef<DiagnosticSurveyHandle>(
  function DiagnosticSurvey(_props, ref) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { diagnostic, guia } = siteContent;
  const totalQuestions = diagnostic.questions.length;

  const secondaryTextColor = isDark
    ? contenidoTokens.derived.textoSecundarioOscuro
    : contenidoColors.grisTexto;
  const primaryTextColor = isDark ? brandColors.white : contenidoColors.tinta;
  const accentColor = isDark ? brandColors.secondary : brandColors.primary;
  const subtleBorderColor = isDark
    ? contenidoTokens.derived.bordeOscuroSutil
    : contenidoColors.borde;

  // Refs
  const cardRef = useRef<HTMLDivElement | null>(null);
  const questionHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const resultHeadingWrapRef = useRef<HTMLDivElement | null>(null);
  const optionRefs = useRef<Array<HTMLDivElement | null>>([]);
  const autoAdvanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasNavigatedRef = useRef(false);

  // Survey state
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [phase, setPhase] = useState<SurveyPhase>('questions');

  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [hp, setHp] = useState(''); // Honeypot — must stay empty for real users.
  const [formStatus, setFormStatus] = useState<FormStatus>('idle');
  const [resultMessage, setResultMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    email?: string;
  }>({});
  const [submittedRecipient, setSubmittedRecipient] =
    useState<SubmittedRecipient | null>(null);

  // Derived
  const currentQuestion = diagnostic.questions[currentStep];
  const selectedValue = currentQuestion
    ? answers[currentQuestion.id]
    : undefined;
  const questionHeadingId = currentQuestion
    ? `diagnostic-question-${currentQuestion.id}`
    : 'diagnostic-question';

  const totalScore = Object.values(answers).reduce((sum, v) => sum + v, 0);
  const matchedIndex = diagnostic.results.findIndex(
    (r) => totalScore >= r.minScore && totalScore <= r.maxScore,
  );
  const resultIndex = matchedIndex >= 0 ? matchedIndex : 0;
  const result = diagnostic.results[resultIndex] ?? diagnostic.results[0];

  // ------ Helpers ------

  const clearAutoAdvanceTimer = useCallback(() => {
    if (autoAdvanceTimerRef.current !== null) {
      clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
  }, []);

  const focusHeadingForPhase = useCallback((targetPhase: SurveyPhase) => {
    if (targetPhase === 'questions') {
      questionHeadingRef.current?.focus({ preventScroll: true });
      return;
    }
    const resultHeading = resultHeadingWrapRef.current?.querySelector('h2');
    if (resultHeading instanceof HTMLElement) {
      resultHeading.tabIndex = -1;
      resultHeading.focus({ preventScroll: true });
    }
  }, []);

  const scrollCardIfNeeded = useCallback(() => {
    const cardEl = cardRef.current;
    if (!cardEl) return;
    const rect = cardEl.getBoundingClientRect();
    if (rect.top < STICKY_HEADER_CLEARANCE_PX) {
      cardEl.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      focusCurrentHeading: () => {
        focusHeadingForPhase(phase);
      },
    }),
    [focusHeadingForPhase, phase],
  );

  // Cleanup pending auto-advance timer on unmount
  useEffect(() => {
    return () => {
      clearAutoAdvanceTimer();
    };
  }, [clearAutoAdvanceTimer]);

  // After user-driven step or phase change, keep card visible and move focus without competing scroll
  useEffect(() => {
    if (!hasNavigatedRef.current) return;
    scrollCardIfNeeded();
    focusHeadingForPhase(phase);
  }, [currentStep, phase, scrollCardIfNeeded, focusHeadingForPhase]);

  // ------ Survey Handlers ------

  const scheduleAutoAdvance = useCallback(
    (stepAtSelection: number) => {
      clearAutoAdvanceTimer();
      if (stepAtSelection >= totalQuestions - 1) return;

      const delay = prefersReducedMotion() ? 0 : AUTO_ADVANCE_DELAY_MS;
      autoAdvanceTimerRef.current = setTimeout(() => {
        autoAdvanceTimerRef.current = null;
        hasNavigatedRef.current = true;
        setCurrentStep((prev) =>
          prev === stepAtSelection && prev < totalQuestions - 1
            ? prev + 1
            : prev,
        );
      }, delay);
    },
    [clearAutoAdvanceTimer, totalQuestions],
  );

  const handleSelectOption = (value: number, shouldAutoAdvance: boolean) => {
    if (!currentQuestion) return;
    clearAutoAdvanceTimer();
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: value }));
    if (shouldAutoAdvance) {
      scheduleAutoAdvance(currentStep);
    }
  };

  const handleOptionKeyDown = (
    event: KeyboardEvent<HTMLDivElement>,
    optionIndex: number,
    optionValue: number,
  ) => {
    if (!currentQuestion) return;
    const optionCount = currentQuestion.options.length;

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault();
      clearAutoAdvanceTimer();
      const nextIndex = (optionIndex + 1) % optionCount;
      const nextOption = currentQuestion.options[nextIndex];
      if (nextOption) {
        setAnswers((prev) => ({ ...prev, [currentQuestion.id]: nextOption.value }));
      }
      optionRefs.current[nextIndex]?.focus({ preventScroll: true });
      return;
    }

    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault();
      clearAutoAdvanceTimer();
      const prevIndex = (optionIndex - 1 + optionCount) % optionCount;
      const prevOption = currentQuestion.options[prevIndex];
      if (prevOption) {
        setAnswers((prev) => ({ ...prev, [currentQuestion.id]: prevOption.value }));
      }
      optionRefs.current[prevIndex]?.focus({ preventScroll: true });
      return;
    }

    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      handleSelectOption(optionValue, currentStep < totalQuestions - 1);
    }
  };

  const handleNext = () => {
    clearAutoAdvanceTimer();
    if (currentStep < totalQuestions - 1) {
      hasNavigatedRef.current = true;
      setCurrentStep((s) => s + 1);
    }
  };

  const handlePrevious = () => {
    clearAutoAdvanceTimer();
    if (currentStep > 0) {
      hasNavigatedRef.current = true;
      setCurrentStep((s) => s - 1);
    }
  };

  const handleSeeResults = () => {
    clearAutoAdvanceTimer();
    hasNavigatedRef.current = true;
    setPhase('results');
  };

  const handleRestart = () => {
    clearAutoAdvanceTimer();
    hasNavigatedRef.current = true;
    setCurrentStep(0);
    setAnswers({});
    setPhase('questions');
    setName('');
    setEmail('');
    setHp('');
    setFormStatus('idle');
    setResultMessage('');
    setFieldErrors({});
    setSubmittedRecipient(null);
  };

  // ------ Form logic ------

  const validate = (): boolean => {
    const errors: { name?: string; email?: string } = {};
    if (!name.trim()) errors.name = diagnostic.form.validation.nameRequired;
    else if (name.trim().length < 2) {
      errors.name = diagnostic.form.validation.nameMin;
    }
    if (!email.trim()) errors.email = diagnostic.form.validation.emailRequired;
    else if (!EMAIL_REGEX.test(email.trim())) {
      errors.email = diagnostic.form.validation.emailInvalid;
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const markFormSuccess = (rawName: string, rawEmail: string) => {
    const trimmedName = rawName.trim();
    const firstName = trimmedName.split(/\s+/)[0] || trimmedName;
    setSubmittedRecipient({ firstName, email: rawEmail.trim() });
    setName('');
    setEmail('');
    setHp('');
    setFormStatus('success');
    setResultMessage('');
  };

  const handleFormSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    const currentName = name.trim();
    const currentEmail = email.trim();

    // Bot trap — if filled, silently pretend success.
    if (hp.trim().length > 0) {
      markFormSuccess(currentName, currentEmail);
      return;
    }

    // Anti-duplicate guard for the same session (per email).
    const sessionKey = `${SESSION_DIAG_KEY}:${currentEmail.toLowerCase()}`;
    if (typeof window !== 'undefined') {
      try {
        if (window.sessionStorage.getItem(sessionKey)) {
          markFormSuccess(currentName, currentEmail);
          return;
        }
      } catch {
        // sessionStorage may be unavailable (private mode); fall through.
      }
    }

    setFormStatus('loading');
    setResultMessage('');

    const diagnosticData = {
      answers,
      totalScore,
      resultLevel: result.level,
      resultTitle: result.title,
      resultDescription: result.description,
      resultRecommendation: result.recommendation,
      resultEmoji: result.emoji,
    };

    const res = await submitLead({
      name: currentName,
      email: currentEmail,
      hp,
      diagnostic: JSON.stringify(diagnosticData),
    });

    if (res.ok) {
      markFormSuccess(currentName, currentEmail);
      if (typeof window !== 'undefined') {
        try {
          window.sessionStorage.setItem(sessionKey, '1');
        } catch {
          /* ignore */
        }
      }
    } else {
      setFormStatus('error');
      setResultMessage(res.message || diagnostic.form.errorMessage);
    }
  };

  // =========================================================================
  // RENDER — Questions phase
  // =========================================================================

  if (phase === 'questions' && currentQuestion) {
    const progressText = formatTemplate(diagnostic.progress.valueTextTemplate, {
      actual: currentStep + 1,
      total: totalQuestions,
    });
    const selectedIndex = currentQuestion.options.findIndex(
      (o) => o.value === selectedValue,
    );

    return (
      <Container maxWidth="lg">
        <Box
          ref={cardRef}
          sx={{
            maxWidth: 720,
            mx: 'auto',
            scrollMarginTop: { xs: '76px', md: '88px' },
          }}
        >
          <TarjetaContenido sx={{ p: { xs: 2.25, sm: 3.5, md: 4 } }}>
            {/* Progress header + 6 segments */}
            <Box sx={{ mb: { xs: 2.5, md: 3.5 } }}>
              <Etiqueta
                texto={progressText}
                tamano="chica"
                sx={{ mb: 1.25 }}
              />
              <Box
                role="progressbar"
                aria-label={diagnostic.progress.ariaLabel}
                aria-valuemin={1}
                aria-valuemax={totalQuestions}
                aria-valuenow={currentStep + 1}
                aria-valuetext={progressText}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: `repeat(${totalQuestions}, 1fr)`,
                  gap: 0.75,
                }}
              >
                {diagnostic.questions.map((q, idx) => {
                  const filled = idx <= currentStep;
                  return (
                    <Box
                      key={q.id}
                      aria-hidden="true"
                      sx={{
                        height: 8,
                        borderRadius: `${contenidoTokens.radii.pildora}px`,
                        bgcolor: filled
                          ? accentColor
                          : subtleBorderColor,
                        transition: 'background-color 180ms ease',
                        '@media (prefers-reduced-motion: reduce)': {
                          transition: 'none',
                        },
                      }}
                    />
                  );
                })}
              </Box>
            </Box>

            {/* Animated question body (short opacity + translate, no Fade wrapper) */}
            <Box
              key={currentQuestion.id}
              sx={{
                animation: `${stepEnter} 180ms ease-out`,
                '@media (prefers-reduced-motion: reduce)': {
                  animation: 'none',
                },
              }}
            >
              <Typography
                ref={questionHeadingRef}
                id={questionHeadingId}
                component="h2"
                tabIndex={-1}
                sx={{
                  mb: { xs: 2.5, md: 3 },
                  fontSize: { xs: '1.25rem', sm: '1.5rem' },
                  fontWeight: 700,
                  color: primaryTextColor,
                  lineHeight: 1.3,
                  '&:focus, &:focus-visible': {
                    outline: 'none',
                  },
                }}
              >
                {currentQuestion.question}
              </Typography>

              <Stack
                spacing={1.5}
                role="radiogroup"
                aria-labelledby={questionHeadingId}
              >
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = selectedValue === option.value;
                  const isTabbable =
                    selectedIndex >= 0 ? idx === selectedIndex : idx === 0;
                  const letter = diagnostic.optionLetters[idx] ?? String(idx + 1);

                  return (
                    <Box
                      key={option.value}
                      ref={(el: HTMLDivElement | null) => {
                        optionRefs.current[idx] = el;
                      }}
                      role="radio"
                      aria-checked={isSelected}
                      tabIndex={isTabbable ? 0 : -1}
                      onClick={() =>
                        handleSelectOption(
                          option.value,
                          currentStep < totalQuestions - 1,
                        )
                      }
                      onKeyDown={(e) =>
                        handleOptionKeyDown(e, idx, option.value)
                      }
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: { xs: 1.5, sm: 2 },
                        minHeight: { xs: 56, md: 60 },
                        px: { xs: 1.75, sm: 2.25 },
                        py: 1.5,
                        borderRadius: `${contenidoTokens.radii.paso}px`,
                        borderStyle: 'solid',
                        borderWidth: isSelected ? 2 : 1.5,
                        borderColor: isSelected
                          ? brandColors.secondary
                          : subtleBorderColor,
                        bgcolor: isSelected
                          ? alpha(brandColors.secondary, isDark ? 0.16 : 0.22)
                          : 'transparent',
                        cursor: 'pointer',
                        userSelect: 'none',
                        transition:
                          'border-color 150ms ease, background-color 150ms ease',
                        '@media (hover: hover)': {
                          '&:hover': {
                            borderColor: isSelected
                              ? brandColors.secondary
                              : alpha(brandColors.secondary, 0.7),
                            bgcolor: alpha(
                              brandColors.secondary,
                              isSelected
                                ? isDark
                                  ? 0.2
                                  : 0.26
                                : isDark
                                  ? 0.08
                                  : 0.1,
                            ),
                          },
                        },
                        '&:focus-visible': {
                          outline: `2px solid ${accentColor}`,
                          outlineOffset: 2,
                        },
                        '@media (prefers-reduced-motion: reduce)': {
                          transition: 'none',
                        },
                      }}
                    >
                      <Box
                        aria-hidden="true"
                        sx={{
                          width: 36,
                          height: 36,
                          flexShrink: 0,
                          borderRadius: '10px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontFamily: contenidoTokens.fonts.mono,
                          fontWeight: 600,
                          fontSize: '0.875rem',
                          lineHeight: 1,
                          bgcolor: isSelected
                            ? brandColors.secondary
                            : isDark
                              ? contenidoTokens.derived.pildoraGrisOscura
                              : contenidoTokens.derived.pildoraGris,
                          color: isSelected
                            ? contenidoColors.tinta
                            : primaryTextColor,
                        }}
                      >
                        {letter}
                      </Box>

                      <Typography
                        sx={{
                          flex: 1,
                          minWidth: 0,
                          fontWeight: isSelected ? 600 : 500,
                          color: primaryTextColor,
                          fontSize: { xs: '0.9375rem', md: '1rem' },
                          lineHeight: 1.4,
                        }}
                      >
                        {option.label}
                      </Typography>

                      <CheckCircleRoundedIcon
                        aria-hidden="true"
                        sx={{
                          flexShrink: 0,
                          fontSize: 22,
                          color: isSelected ? accentColor : 'transparent',
                          visibility: isSelected ? 'visible' : 'hidden',
                        }}
                      />
                    </Box>
                  );
                })}
              </Stack>
            </Box>

            {/* Navigation buttons */}
            <Stack
              direction="row"
              spacing={2}
              justifyContent="space-between"
              alignItems="center"
              sx={{ mt: { xs: 3, md: 4 } }}
            >
              <Button
                variant="outlined"
                color={isDark ? 'secondary' : 'primary'}
                onClick={handlePrevious}
                disabled={currentStep === 0}
                startIcon={<ArrowBackIcon aria-hidden="true" />}
                sx={{
                  visibility: currentStep === 0 ? 'hidden' : 'visible',
                  borderRadius: `${contenidoTokens.radii.boton}px`,
                }}
              >
                {diagnostic.navigation.previous}
              </Button>

              {currentStep === totalQuestions - 1 ? (
                <CtaButton
                  onClick={handleSeeResults}
                  disabled={selectedValue === undefined}
                  sx={{
                    borderRadius: `${contenidoTokens.radii.boton}px`,
                    px: { xs: 2.5, sm: 3 },
                  }}
                >
                  {diagnostic.navigation.seeResults}
                </CtaButton>
              ) : selectedValue !== undefined ? (
                <Button
                  variant="outlined"
                  color={isDark ? 'secondary' : 'primary'}
                  onClick={handleNext}
                  endIcon={<ArrowForwardIcon aria-hidden="true" />}
                  sx={{ borderRadius: `${contenidoTokens.radii.boton}px` }}
                >
                  {diagnostic.navigation.next}
                </Button>
              ) : null}
            </Stack>
          </TarjetaContenido>
        </Box>
      </Container>
    );
  }

  // =========================================================================
  // RENDER — Results phase
  // =========================================================================

  const levelCounterText = formatTemplate(
    diagnostic.resultSection.levelCounterTemplate,
    {
      actual: resultIndex + 1,
      total: diagnostic.results.length,
    },
  );
  const nextStep = resolveNextStep(result.level, guia.visible);
  const successTitle = submittedRecipient
    ? formatTemplate(diagnostic.form.successTitleTemplate, {
        nombre: submittedRecipient.firstName,
        correo: submittedRecipient.email,
      })
    : '';

  return (
    <Container maxWidth="lg">
      <Box
        ref={cardRef}
        sx={{
          maxWidth: 720,
          mx: 'auto',
          scrollMarginTop: { xs: '76px', md: '88px' },
          animation: `${stepEnter} 220ms ease-out`,
          '@media (prefers-reduced-motion: reduce)': {
            animation: 'none',
          },
        }}
      >
        <Stack spacing={3}>
          {/* 1. Tarjeta de resultado */}
          <TarjetaContenido sx={{ p: { xs: 2.5, sm: 3.5, md: 4 } }}>
            <Etiqueta texto={diagnostic.resultSection.eyebrow} />

            <Box ref={resultHeadingWrapRef} sx={{ mt: 1 }}>
              <Titular
                texto={result.title}
                nivel="seccion"
                component="h2"
                sx={{
                  pt: '0.12em',
                  '&:focus, &:focus-visible': {
                    outline: 'none',
                  },
                }}
              />
            </Box>

            {/* Medidor de 4 niveles */}
            <Box
              component="div"
              aria-label={diagnostic.resultSection.meterAriaLabel}
              sx={{ mt: { xs: 2.5, md: 3 } }}
            >
              <Typography
                sx={{
                  fontFamily: contenidoTokens.fonts.mono,
                  fontWeight: 600,
                  fontSize: '0.75rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: accentColor,
                  mb: 1.5,
                }}
              >
                {levelCounterText}
              </Typography>

              {/* xs: SOLO lista vertical (sin barra de 4 segmentos) */}
              <Stack
                component="ol"
                spacing={1}
                sx={{
                  display: { xs: 'flex', sm: 'none' },
                  listStyle: 'none',
                  p: 0,
                  m: 0,
                }}
              >
                {diagnostic.results.map((item, idx) => {
                  const isCurrent = idx === resultIndex;
                  const isPast = idx < resultIndex;
                  return (
                    <Box
                      key={item.level}
                      component="li"
                      aria-current={isCurrent ? 'step' : undefined}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.25,
                        px: 1.5,
                        py: 1.1,
                        borderRadius: `${contenidoTokens.radii.burbuja}px`,
                        borderStyle: 'solid',
                        borderWidth: isCurrent ? 1.5 : 1,
                        borderColor: isCurrent
                          ? brandColors.secondary
                          : subtleBorderColor,
                        bgcolor: isCurrent
                          ? alpha(brandColors.secondary, isDark ? 0.16 : 0.22)
                          : 'transparent',
                      }}
                    >
                      <Box
                        aria-hidden="true"
                        sx={{
                          width: 24,
                          height: 24,
                          borderRadius: '50%',
                          flexShrink: 0,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontFamily: contenidoTokens.fonts.mono,
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          bgcolor: isCurrent
                            ? accentColor
                            : isPast
                              ? alpha(accentColor, 0.28)
                              : isDark
                                ? contenidoTokens.derived.pildoraGrisOscura
                                : contenidoTokens.derived.pildoraGris,
                          color: isCurrent
                            ? isDark
                              ? contenidoColors.tinta
                              : contenidoTokens.derived.superficieClara
                            : primaryTextColor,
                        }}
                      >
                        {idx + 1}
                      </Box>
                      <Typography
                        sx={{
                          fontSize: '0.875rem',
                          lineHeight: 1.35,
                          fontWeight: isCurrent ? 700 : 500,
                          color: isCurrent
                            ? primaryTextColor
                            : secondaryTextColor,
                        }}
                      >
                        {item.title}
                      </Typography>
                    </Box>
                  );
                })}
              </Stack>

              {/* sm+: rejilla de 4 columnas */}
              <Box
                component="ol"
                sx={{
                  display: { xs: 'none', sm: 'grid' },
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: 1.25,
                  listStyle: 'none',
                  p: 0,
                  m: 0,
                }}
              >
                {diagnostic.results.map((item, idx) => {
                  const isCurrent = idx === resultIndex;
                  const isPast = idx < resultIndex;
                  return (
                    <Box
                      key={item.level}
                      component="li"
                      aria-current={isCurrent ? 'step' : undefined}
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 1,
                        p: 1.25,
                        borderRadius: `${contenidoTokens.radii.burbuja}px`,
                        borderStyle: 'solid',
                        borderWidth: isCurrent ? 1.5 : 1,
                        borderColor: isCurrent
                          ? brandColors.secondary
                          : 'transparent',
                        bgcolor: isCurrent
                          ? alpha(brandColors.secondary, isDark ? 0.14 : 0.18)
                          : 'transparent',
                      }}
                    >
                      <Box
                        aria-hidden="true"
                        sx={{
                          height: 8,
                          borderRadius: `${contenidoTokens.radii.pildora}px`,
                          bgcolor: isCurrent
                            ? accentColor
                            : isPast
                              ? alpha(accentColor, 0.35)
                              : subtleBorderColor,
                        }}
                      />
                      <Typography
                        sx={{
                          fontSize: '0.8125rem',
                          lineHeight: 1.3,
                          fontWeight: isCurrent ? 700 : 500,
                          color: isCurrent
                            ? primaryTextColor
                            : secondaryTextColor,
                        }}
                      >
                        {item.title}
                      </Typography>
                    </Box>
                  );
                })}
              </Box>
            </Box>

            {/* Descripción (alineada a la izquierda, sin justify ni emoji) */}
            <Typography
              sx={{
                mt: { xs: 2.5, md: 3 },
                color: primaryTextColor,
                fontSize: { xs: '0.96875rem', md: '1.0625rem' },
                lineHeight: 1.65,
              }}
            >
              {result.description}
            </Typography>

            {/* Bloque "Lo primero que yo haría" */}
            <Box
              sx={{
                mt: { xs: 2.5, md: 3 },
                p: { xs: 2, sm: 2.5 },
                borderRadius: `4px ${contenidoTokens.radii.burbuja}px ${contenidoTokens.radii.burbuja}px 4px`,
                bgcolor: isDark
                  ? contenidoColors.azulNoche
                  : contenidoColors.consejo,
                borderLeft: `4px solid ${accentColor}`,
              }}
            >
              <Etiqueta
                texto={diagnostic.resultSection.firstStepLabel}
                oscuro={isDark}
                tamano="chica"
                sx={{ mb: 0.75 }}
              />
              <Typography
                sx={{
                  color: primaryTextColor,
                  fontSize: { xs: '0.9375rem', md: '1rem' },
                  lineHeight: 1.6,
                }}
              >
                {result.recommendation}
              </Typography>
            </Box>
          </TarjetaContenido>

          {/* 2. Formulario o Tarjeta de éxito */}
          {formStatus !== 'success' ? (
            <TarjetaContenido sx={{ p: { xs: 2.5, sm: 3.5, md: 4 } }}>
              <SectionHeader
                title={diagnostic.form.title}
                subtitle={diagnostic.form.description}
                headingComponent="h3"
                size="card"
              />

              <Box sx={{ mt: 2 }}>
                <InlineNotice
                  open={formStatus === 'error'}
                  severity="error"
                  message={resultMessage}
                  onClose={() => {
                    setFormStatus('idle');
                    setResultMessage('');
                  }}
                  closeAriaLabel={diagnostic.form.errorCloseAriaLabel}
                />
              </Box>

              <Box
                component="form"
                onSubmit={handleFormSubmit}
                noValidate
                aria-label={diagnostic.form.formAriaLabel}
                sx={{ mt: formStatus === 'error' ? 2 : 2.5 }}
              >
                {/* Honeypot field (hidden from users, catches bots). */}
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
                    inputProps={{ tabIndex: -1, 'aria-hidden': true }}
                  />
                </Box>

                <Stack spacing={2}>
                  <TextField
                    id="diagnostic-name"
                    name="name"
                    label={diagnostic.form.nameLabel}
                    placeholder={diagnostic.form.namePlaceholder}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (fieldErrors.name) {
                        setFieldErrors((prev) => ({
                          ...prev,
                          name: undefined,
                        }));
                      }
                    }}
                    error={Boolean(fieldErrors.name)}
                    helperText={fieldErrors.name}
                    disabled={formStatus === 'loading'}
                    fullWidth
                    size="medium"
                    inputProps={{ autoComplete: 'given-name' }}
                  />
                  <TextField
                    id="diagnostic-email"
                    name="email"
                    type="email"
                    label={diagnostic.form.emailLabel}
                    placeholder={diagnostic.form.emailPlaceholder}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (fieldErrors.email) {
                        setFieldErrors((prev) => ({
                          ...prev,
                          email: undefined,
                        }));
                      }
                    }}
                    error={Boolean(fieldErrors.email)}
                    helperText={fieldErrors.email}
                    disabled={formStatus === 'loading'}
                    fullWidth
                    size="medium"
                    inputProps={{ autoComplete: 'email' }}
                  />
                  <CtaButton
                    type="submit"
                    loading={formStatus === 'loading'}
                    loadingLabel={diagnostic.form.submittingLabel}
                    fullWidth
                    sx={{
                      py: 1.5,
                      borderRadius: `${contenidoTokens.radii.boton}px`,
                      fontSize: '1rem',
                      fontWeight: 700,
                    }}
                  >
                    {diagnostic.form.buttonLabel}
                  </CtaButton>
                </Stack>

                <Box sx={{ mt: 2, textAlign: 'center' }}>
                  <Typography
                    variant="body2"
                    sx={{
                      color: secondaryTextColor,
                      fontSize: { xs: '0.75rem', md: '0.8125rem' },
                      lineHeight: 1.5,
                    }}
                  >
                    {diagnostic.form.disclaimer}
                  </Typography>
                  <MuiLink
                    component={NextLink}
                    href={diagnostic.form.privacyLinkHref}
                    sx={{
                      display: 'inline-block',
                      mt: 0.5,
                      fontSize: { xs: '0.75rem', md: '0.8125rem' },
                      fontWeight: 600,
                      textDecoration: 'underline',
                    }}
                  >
                    {diagnostic.form.privacyLinkLabel}
                  </MuiLink>
                </Box>
              </Box>
            </TarjetaContenido>
          ) : (
            <TarjetaContenido
              variante="destacada"
              sx={{ p: { xs: 2.5, sm: 3.5, md: 4 } }}
            >
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                alignItems={{ xs: 'flex-start', sm: 'center' }}
                role="status"
                aria-live="polite"
              >
                <CheckCircleOutlineRoundedIcon
                  aria-hidden="true"
                  sx={{
                    fontSize: 36,
                    color: accentColor,
                    flexShrink: 0,
                  }}
                />
                <Box sx={{ minWidth: 0 }}>
                  <Typography
                    component="h3"
                    sx={{
                      fontSize: { xs: '1.0625rem', md: '1.1875rem' },
                      fontWeight: 700,
                      lineHeight: 1.35,
                      color: primaryTextColor,
                      overflowWrap: 'anywhere',
                    }}
                  >
                    {successTitle}
                  </Typography>
                  <Typography
                    sx={{
                      mt: 0.75,
                      fontSize: { xs: '0.9rem', md: '0.9375rem' },
                      lineHeight: 1.5,
                      color: secondaryTextColor,
                    }}
                  >
                    {diagnostic.form.successNote}
                  </Typography>
                </Box>
              </Stack>
            </TarjetaContenido>
          )}

          {/* 3. Tu siguiente paso (BloqueOscuro) */}
          <BloqueOscuro
            etiqueta={diagnostic.nextStepLabel}
            sx={{ p: { xs: 2.5, sm: 3.5, md: 4 } }}
          >
            <Typography
              component="h3"
              sx={{
                fontFamily: contenidoTokens.fonts.display,
                fontWeight: 400,
                fontSize: { xs: '1.625rem', sm: '2rem' },
                lineHeight: 1.12,
                textTransform: 'uppercase',
                color: contenidoTokens.derived.superficieClara,
                mt: 0.5,
              }}
            >
              {nextStep.title}
            </Typography>
            <Typography
              sx={{
                mt: 1.25,
                fontSize: { xs: '0.9375rem', md: '1rem' },
                lineHeight: 1.6,
                color: contenidoTokens.derived.textoSecundarioOscuro,
                maxWidth: 600,
              }}
            >
              {nextStep.description}
            </Typography>

            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={{ xs: 1.5, sm: 2.5 }}
              alignItems={{ xs: 'stretch', sm: 'center' }}
              sx={{ mt: { xs: 2.5, md: 3 } }}
            >
              <CtaButton
                component={NextLink}
                href={nextStep.primaryButton.href}
                sx={{
                  px: 3,
                  py: 1.4,
                  fontWeight: 800,
                  fontSize: '0.96875rem',
                  borderRadius: `${contenidoTokens.radii.boton}px`,
                  '&.Mui-focusVisible, &:focus-visible': {
                    outline: `2px solid ${brandColors.secondary}`,
                    outlineOffset: 3,
                  },
                }}
              >
                {nextStep.primaryButton.label}
              </CtaButton>

              {nextStep.secondaryLink ? (
                nextStep.secondaryLink.external ? (
                  <MuiLink
                    href={nextStep.secondaryLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      color: brandColors.secondary,
                      fontWeight: 700,
                      fontSize: '0.9375rem',
                      textAlign: { xs: 'center', sm: 'left' },
                      py: 0.75,
                      '&.Mui-focusVisible, &:focus-visible': {
                        outline: `2px solid ${brandColors.secondary}`,
                        outlineOffset: 3,
                        borderRadius: 1,
                      },
                    }}
                  >
                    {nextStep.secondaryLink.label}
                  </MuiLink>
                ) : (
                  <MuiLink
                    component={NextLink}
                    href={nextStep.secondaryLink.href}
                    sx={{
                      color: brandColors.secondary,
                      fontWeight: 700,
                      fontSize: '0.9375rem',
                      textAlign: { xs: 'center', sm: 'left' },
                      py: 0.75,
                      '&.Mui-focusVisible, &:focus-visible': {
                        outline: `2px solid ${brandColors.secondary}`,
                        outlineOffset: 3,
                        borderRadius: 1,
                      },
                    }}
                  >
                    {nextStep.secondaryLink.label}
                  </MuiLink>
                )
              ) : null}
            </Stack>
          </BloqueOscuro>

          {/* 4. Repetir diagnóstico (enlace de texto discreto) */}
          <Box sx={{ textAlign: 'center', pt: 0.5 }}>
            <Button
              variant="text"
              onClick={handleRestart}
              sx={{
                color: secondaryTextColor,
                fontSize: '0.875rem',
                fontWeight: 600,
                textDecoration: 'underline',
                textUnderlineOffset: 3,
                '&:hover': {
                  color: primaryTextColor,
                  textDecoration: 'underline',
                  bgcolor: 'transparent',
                },
              }}
            >
              {diagnostic.navigation.restart}
            </Button>
          </Box>
        </Stack>
      </Box>
    </Container>
  );
});

export default DiagnosticSurvey;
