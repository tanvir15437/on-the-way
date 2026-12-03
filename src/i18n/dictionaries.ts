import { lang } from "next/root-params"
import { notFound } from "next/navigation"
import { hasLocale, type Locale } from "./config"

const dictionaries = {
  bn: () => import("./dictionaries/bn.json").then((m) => m.default),
  en: () => import("./dictionaries/en.json").then((m) => m.default),
}

export type Dictionary = Awaited<ReturnType<(typeof dictionaries)["bn"]>>

/** Current locale from the URL (/bn/... or /en/...). Server only. */
export async function getLocale(): Promise<Locale> {
  const value = await lang()
  if (!hasLocale(value)) notFound()
  return value
}

/** Dictionary for the current locale. Server only. */
export async function getDictionary(): Promise<Dictionary> {
  return dictionaries[await getLocale()]()
}
