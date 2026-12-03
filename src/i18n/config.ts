// Brief: Bangla is the default language. TEMPORARY: "en" while the design is reviewed in English.
// Switch back to "bn" before launch.
export const locales = ["bn", "en"] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = "en"

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value)

export const localeCookie = "otw_lang"
