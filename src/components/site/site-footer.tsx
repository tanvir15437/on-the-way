import Link from "next/link"
import { LanguageSwitch } from "@/components/shared/language-switch"
import { href, type RouteKey } from "@/config/routes"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"
import { Container } from "./container"
import { Logo } from "./logo"
import { ButtonLink } from "./button-link"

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
      ],
    },
  ]

  return (
    <footer id="site-footer" className="bg-deep text-deep-foreground">
      <Container className="pt-14 lg:pt-20">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 type-body-lg text-deep-muted">{f.tagline}</p>
            <ButtonLink href={href(locale, "register")} variant="highlight" className="mt-6">
              {n.cta}
            </ButtonLink>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className="text-14 font-semibold">{col.title}</p>
                <ul className="mt-2">
                  {col.links.map(([label, key]) => (
                    <li key={key}>
                      <Link
                        href={href(locale, key)}
                        className="inline-flex min-h-tap items-center text-14 text-deep-muted hover:text-deep-foreground"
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

        <div className="mt-12 flex flex-col gap-3 border-t border-deep-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-12 text-deep-muted">
            <p>{f.rights}</p>
            <p>{t.common.testMode}</p>
          </div>
          <LanguageSwitch
            current={locale}
            label={t.common.switchLanguage}
            className="self-start text-deep-foreground hover:bg-deep-foreground/10 hover:text-deep-foreground"
          />
        </div>
      </Container>

      {/* giant wordmark (reference: Pointer) */}
      <p
        aria-hidden
        className="mt-6 overflow-hidden text-center text-[19vw] leading-[0.8] font-bold tracking-display text-deep-foreground/[0.07] select-none"
      >
        {t.common.brand}
      </p>
    </footer>
  )
}
