/**
 * Presentation formatters. The production project routed these through the settings slice
 * (currency, measurement system, locale-aware date library); this example keeps them local
 * and backed by `Intl`, because none of that state exists on a public read-only page.
 */

export function formatPrice(value: number, currencyCode = 'usd', locale = 'en'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currencyCode.toUpperCase(),
    maximumFractionDigits: 0
  }).format(value);
}

export function formatDate(value: string | undefined, locale = 'en'): string {
  if (!value) {
    return '';
  }

  return new Intl.DateTimeFormat(locale, { month: 'long', day: 'numeric', year: 'numeric' }).format(new Date(value));
}
