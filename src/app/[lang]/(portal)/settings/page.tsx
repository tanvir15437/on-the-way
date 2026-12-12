import type { Metadata } from "next"
import { Info } from "lucide-react"
import { SettingsView } from "@/components/portal/settings-view"
import { href } from "@/config/routes"
import { getDictionary, getLocale } from "@/i18n/dictionaries"

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).portal.settings.title }
}

/** Settings: account, notifications, privacy, devices, delete. DEMO: switches are not stored yet. */
export default async function SettingsPage() {
  const locale = await getLocale()
  const t = await getDictionary()
  const s = t.portal.settings

  return (
    <div className="grid grid-cols-1 gap-6 lg:gap-8">
      <div>
        <h1 className="font-display text-32 leading-[1.1] font-semibold text-ink sm:text-40">{s.title}</h1>
        <p className="mt-2 text-16 text-body">{s.subtitle}</p>
        <p className="mt-1 flex items-center gap-2 text-14 text-body">
          <Info aria-hidden className="size-4 shrink-0" /> {t.portal.demo}
        </p>
      </div>
      <SettingsView
        t={s}
        locale={locale}
        languages={[
          { locale: "bn", label: "বাংলা", href: href("bn", "settings") },
          { locale: "en", label: "English", href: href("en", "settings") },
        ]}
      />
    </div>
  )
}
