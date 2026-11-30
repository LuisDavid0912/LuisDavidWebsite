export interface PaymentMethodConfig {
  readonly activo: boolean;
  readonly url: string;
}

/**
 * Returns true only when the payment method is enabled and has an HTTPS URL.
 */
export function isPaymentMethodAvailable(method: PaymentMethodConfig): boolean {
  return method.activo && method.url.trim().startsWith('https://');
}

/**
 * Detects Stripe test Payment Link URLs so dev mode can surface a test banner.
 */
export function isStripeTestUrl(url: string): boolean {
  return url.includes('/test_');
}

/**
 * Formats the guide price consistently for display (e.g. "$549 MXN").
 */
export function formatGuidePrice(precio: number, moneda: string): string {
  return `$${precio.toLocaleString('es-MX')} ${moneda}`;
}
