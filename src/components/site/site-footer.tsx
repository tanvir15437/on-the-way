import Link from "next/link"
import { LanguageSwitch } from "@/components/shared/language-switch"
import { href, type RouteKey } from "@/config/routes"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"
import { PageContainer, PillLink } from "@/components/site/kit"
import { Logo } from "./logo"

export function SiteFooter({ locale, t }: { locale: Locale; t: Dictionary }) {
  const n = t.nav
  const f = t.footer
  const columns: { title: string; links: [string, RouteKey][] }[] = [
    {
      title: f.columns.services,
      links: [
        [n.serviceItems.send.title, "send"],
        [n.serviceItems.ride.title, "ride"],
        [n.serviceItems.tasks.title, "tasks"],
        [n.serviceItems.flat.title, "flat"],
        [n.findItems.workers.title, "workers"],
        [n.findItems.trips.title, "trips"],
      ],
    },
    {
      title: f.columns.company,
      links: [
        [n.about, "about"],
        [n.howItWorks, "howItWorks"],
        [n.fees, "fees"],
        [n.contact, "contact"],
      ],
    },
    {
      title: f.columns.help,
      links: [
        [n.safety, "safety"],
        [f.bannedItems, "bannedItems"],
        [n.faq, "faq"],
        [f.terms, "terms"],
        [f.privacy, "privacy"],
      ],
    },
    {
      title: f.columns.earn,
      links: [
        [n.becomeWorker, "becomeWorker"],
        [n.becomeTraveller, "becomeTraveller"],
        [n.postTask, "newTask"],
      ],
    },
  ]

  return (
    <footer id="site-footer" className="bg-ink text-white">
      <PageContainer className="pt-16 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_2fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-18 text-ink-muted">{f.tagline}</p>
            <PillLink href={href(locale, "register")} tone="light" className="mt-8">
              {n.cta}
            </PillLink>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className="text-20 font-semibold">{col.title}</p>
                <ul className="mt-4 grid gap-1">
                  {col.links.map(([label, key]) => (
                    <li key={key}>
                      <Link
                        href={href(locale, key)}
                        className="inline-flex min-h-tap items-center text-16 text-ink-muted transition-colors hover:text-white"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-ink-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-14 text-ink-muted">
            <p>{f.rights}</p>
            <p>{t.common.testMode}</p>
          </div>
          <LanguageSwitch
            current={locale}
            label={t.common.switchLanguage}
            className="self-start rounded-full text-white hover:bg-white/10 hover:text-white"
          />
        </div>
      </PageContainer>

      {/* giant wordmark (reference: Pointer, Aquora footer logo) */}
      <p
        aria-hidden
        className="mt-6 overflow-hidden text-center text-[19vw] leading-[0.8] font-bold tracking-display text-white/[0.06] select-none"
      >
        {t.common.brand}
      </p>
    </footer>
  )
}
