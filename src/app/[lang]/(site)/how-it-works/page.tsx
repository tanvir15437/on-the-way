import type { Metadata } from "next"
import { Faq } from "@/components/home/faq"
import { FinalCta } from "@/components/home/final-cta"
import { HowItWorks } from "@/components/home/how-it-works"
import { GhostPillLink, HomeHeading, PageContainer, PillLink } from "@/components/site/kit"
import { navIcons, serviceKeys } from "@/components/site/nav-icons"
import { PageHero } from "@/components/site/page-hero"
import { href } from "@/config/routes"
import { getDictionary, getLocale } from "@/i18n/dictionaries"
import { formatNumber } from "@/lib/money"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary()
  return { title: t.home.how.eyebrow, description: t.howPage.subtitle }
}

/**
 * How it works, on one page: inner-page hero → the three steps (same scroll stepper as home,
 * without its "full process" link) → each service step by step → FAQ → join card.
 * The send service block carries #receiving, which other pages link to.
 */
export default async function HowItWorksPage() {
  const locale = await getLocale()
  const t = await getDictionary()
  const p = t.howPage

  return (
    <div className="bg-white">
      <PageHero
        id="how-page-title"
        kicker={t.home.how.eyebrow}
        title={p.title}
        subtitle={p.subtitle}
        photo="/images/dummy/earn-travel.jpg"
      >
        <PillLink href={href(locale, "register")} tone="light">
          {t.nav.cta}
        </PillLink>
        <GhostPillLink href={href(locale, "services")} tone="dark">
          {t.nav.services}
        </GhostPillLink>
      </PageHero>

      <HowItWorks t={t.home.how} locale={locale} showCta={false} />

      {/* every service, step by step */}
      <section aria-labelledby="service-steps-title" className="py-12 lg:py-16">
        <PageContainer>
          <HomeHeading id="service-steps-title" kicker={p.services.eyebrow} title={p.services.title} subtitle={p.services.subtitle} />

          <ul className="mt-12 grid gap-5 lg:mt-14">
            {serviceKeys.map((key) => {
              const s = t.servicePages[key]
              const Icon = navIcons[key]
              return (
                <li
                  key={key}
                  id={key === "send" ? "receiving" : undefined}
                  className="grid scroll-mt-24 gap-8 rounded-tile bg-paper p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12"
                >
                  <div className="flex flex-col items-start">
                    <span className="grid size-12 place-items-center rounded-full bg-white text-ink ring-1 ring-black/[0.05]">
                      <Icon aria-hidden className="size-5" strokeWidth={1.8} />
                    </span>
                    <h3 className="mt-5 font-display text-32 leading-[1.1] font-semibold text-ink">{s.eyebrow}</h3>
                    <p className="mt-3 text-16 text-body">{t.nav.serviceItems[key].desc}</p>
                    <PillLink href={href(locale, key)} className="mt-6 lg:mt-auto">
                      {t.home.services.items[key].cta}
                    </PillLink>
                  </div>

                  {/* steps: numbered cards, in order */}
                  <ol className="grid gap-3 sm:grid-cols-2">
                    {s.steps.map((step, i) => (
                      <li
                        key={step.title}
                        className="flex gap-4 rounded-card bg-white p-4 shadow-[0_1px_2px_rgb(0_0_0/0.04)] ring-1 ring-black/[0.04] sm:block sm:p-5"
                      >
                        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-14 font-semibold text-white tabular-nums">
                          {formatNumber(i + 1, locale)}
                        </span>
                        <div>
                          <p className="text-18 font-semibold text-ink sm:mt-4">{step.title}</p>
                          <p className="mt-1 text-16 text-body">{step.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </li>
              )
            })}
          </ul>
        </PageContainer>
      </section>

      <Faq t={t.home.faq} locale={locale} />
      <FinalCta t={t.home.finalCta} locale={locale} />
    </div>
  )
}
