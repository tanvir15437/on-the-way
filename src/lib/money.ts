import type { Locale } from "@/i18n/config"

/**
 * Money arrives from the API as whole poisha (integer). 100 poisha = 1 taka.
 * The frontend only FORMATS money. Fees and totals come from the API;
 * the helpers below are for mock data and previews only.
 */
export type Poisha = number

const formatters: Record<Locale, Intl.NumberFormat> = {
  bn: new Intl.NumberFormat("bn-BD", { maximumFractionDigits: 2 }),
  en: new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }),
}

/** 41200 → "৪১২ টাকা" (bn) or "412 tk" (en). Shows poisha only when not zero. */
export function formatTaka(poisha: Poisha, locale: Locale): string {
  const amount = formatters[locale].format(poisha / 100)
  return locale === "bn" ? `${amount} টাকা` : `${amount} tk`
}

/** Digits only, in the locale's script (for counters, positions, OTP hints). */
export function formatNumber(value: number, locale: Locale): string {
  return formatters[locale].format(value)
}

// Fee rates from the brief (part 5). The API fixes the real values per escrow.
export const CLIENT_FEE_RATE = 0.03
export const WORKER_FEE_RATE = 0.07

/** Preview breakdown for mock screens. Never use for real payments. */
export function previewBreakdown(pricePoisha: Poisha) {
  const clientFee = Math.round(pricePoisha * CLIENT_FEE_RATE)
  const workerFee = Math.round(pricePoisha * WORKER_FEE_RATE)
  return {
    price: pricePoisha,
    clientFee,
    clientPays: pricePoisha + clientFee,
    workerFee,
    workerGets: pricePoisha - workerFee,
    platformEarns: clientFee + workerFee,
  }
}
