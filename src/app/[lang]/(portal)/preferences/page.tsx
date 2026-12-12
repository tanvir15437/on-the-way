import type { Metadata } from "next"
import { PreferencesForm } from "@/components/portal/preferences-form"
import { href } from "@/config/routes"
import { getDictionary, getLocale } from "@/i18n/dictionaries"

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).portal.prefs.title }
}

/** Match preferences: what you offer and need, where, when, lowest price, and whether to suggest you. */
export default async function PreferencesPage() {
  const locale = await getLocale()
  const t = await getDictionary()
  const p = t.portal.prefs

  return (
    <div className="grid grid-cols-1 gap-6 lg:gap-8">
      <div>
        <h1 className="font-display text-32 leading-[1.1] font-semibold text-ink sm:text-40">{p.title}</h1>
        <p className="mt-2 max-w-2xl text-16 text-body">{p.subtitle}</p>
      </div>
      <PreferencesForm t={p} m={t.portal.match} f={t.portal.forYou} services={t.nav.serviceItems} forYouHref={href(locale, "forYou")} locale={locale} />
    </div>
  )
}
