import type { Metadata } from "next"
import { Info } from "lucide-react"
import { ForYouView } from "@/components/portal/for-you-view"
import { demoReach } from "@/config/portal-demo"
import { href } from "@/config/routes"
import { getDictionary, getLocale } from "@/i18n/dictionaries"

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).portal.forYou.title }
}

/** For you: posts and people ranked from the member's match preferences. DEMO data, ranked in the browser. */
export default async function ForYouPage() {
  const locale = await getLocale()
  const t = await getDictionary()
  const f = t.portal.forYou

  return (
    <div className="grid grid-cols-1 gap-6 lg:gap-8">
      <div>
        <h1 className="font-display text-32 leading-[1.1] font-semibold text-ink sm:text-40">{f.title}</h1>
        <p className="mt-2 max-w-2xl text-16 text-body">{f.subtitle}</p>
        <p className="mt-1 flex items-center gap-2 text-14 text-body">
          <Info aria-hidden className="size-4 shrink-0" /> {t.portal.demo}
        </p>
      </div>
      <ForYouView
        t={f}
        m={t.portal.match}
        services={t.nav.serviceItems}
        messagesHref={href(locale, "messages")}
        prefsHref={href(locale, "preferences")}
        locale={locale}
        reach={demoReach}
      />
    </div>
  )
}
