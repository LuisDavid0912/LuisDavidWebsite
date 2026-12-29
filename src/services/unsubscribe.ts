/**
 * Unsubscribe Service
 *
 * Infrastructure layer for email unsubscribe webhook communication.
 * No UI, no storage, and no console logging of tokens.
 */

const UNSUBSCRIBE_WEBHOOK_URL =
  'https://n8n.luisdavidmag.com/webhook/correo-baja';
const REQUEST_TIMEOUT_MS = 10_000;
const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type UnsubscribeStatus = 'done' | 'invalid' | 'error';

export interface UnsubscribeResult {
  status: UnsubscribeStatus;
}

export function isValidUnsubscribeToken(
  token: string | null | undefined,
): token is string {
  return typeof token === 'string' && UUID_REGEX.test(token.trim());
}

/**
 * Send an unsubscribe confirmation request for a validated UUID token.
 * Strictly maps HTTP 200 -> 'done', 404 -> 'invalid', everything else -> 'error'.
 */
export async function requestUnsubscribe(
  token: string,
): Promise<UnsubscribeResult> {
  if (!isValidUnsubscribeToken(token)) {
    return { status: 'invalid' };
  }

  const trimmed = token.trim();
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(UNSUBSCRIBE_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ token: trimmed }),
      signal: controller.signal,
    });

    if (response.status === 200) {
      return { status: 'done' };
    }
    if (response.status === 404) {
      return { status: 'invalid' };
    }
    return { status: 'error' };
  } catch {
    return { status: 'error' };
  } finally {
    clearTimeout(timeoutId);
  }
}
