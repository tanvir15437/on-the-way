import type { Metadata } from "next"
import { Ban, Camera, Check, KeyRound, MapPinned, MessageCircle, PhoneCall, ShieldAlert, UserRoundSearch } from "lucide-react"
import { Faq } from "@/components/home/faq"
import { FinalCta } from "@/components/home/final-cta"
import { Trust } from "@/components/home/trust"
import { GhostPillLink, HomeHeading, PageContainer, PillLink } from "@/components/site/kit"
import { PageHero } from "@/components/site/page-hero"
import { href } from "@/config/routes"
import { getDictionary, getLocale } from "@/i18n/dictionaries"
import { formatNumber } from "@/lib/money"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary()
  return { title: t.nav.safety, description: t.safetyPage.subtitle }
}

/** One icon per tip, in the same order as `tips.items`. */
const tipIcons = [UserRoundSearch, MessageCircle, MapPinned, KeyRound, Camera, ShieldAlert]

/**
 * Safety, on one page: inner-page hero → how trust works (the home bento, without its link here) →
 * habits that keep you safe → what can and can't be carried (#banned-items) → how reports work → FAQ → join card.
 */
export default async function SafetyPage() {
  const locale = await getLocale()
  const t = await getDictionary()
  const p = t.safetyPage
  const send = t.servicePages.send
  const common = t.servicePages.common

  return (
    <div className="bg-white">
      <PageHero
        id="safety-title"
        kicker={t.nav.safety}
        title={p.title}
        subtitle={p.subtitle}
        photo="/images/dummy/local-task.jpg"
      >
        <PillLink href={href(locale, "register")} tone="light">
          {t.nav.cta}
        </PillLink>
        <GhostPillLink href="#banned-items" tone="dark">
          {p.banned.eyebrow}
        </GhostPillLink>
      </PageHero>

      <Trust t={t.home.trust} locale={locale} showCta={false} />

      {/* habits */}
      <section aria-labelledby="tips-title" className="py-12 lg:py-16">
        <PageContainer>
          <HomeHeading id="tips-title" kicker={p.tips.eyebrow} title={p.tips.title} subtitle={p.tips.subtitle} />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-5">
            {p.tips.items.map((tip, i) => {
              const Icon = tipIcons[i]
              return (
                <li key={tip.title} className="rounded-tile bg-paper p-6">
                  <span className="grid size-11 place-items-center rounded-full bg-white text-ink ring-1 ring-black/[0.05]">
                    <Icon aria-hidden className="size-5" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 text-20 font-semibold tracking-heading text-ink">{tip.title}</h3>
                  <p className="mt-2 text-16 text-body">{tip.desc}</p>
                </li>
              )
            })}
          </ul>
        </PageContainer>
      </section>

      {/* allowed / banned (footer and other pages link here) */}
      <section id="banned-items" aria-labelledby="banned-title" className="scroll-mt-24 py-12 lg:py-16">
        <PageContainer>
          <HomeHeading id="banned-title" kicker={p.banned.eyebrow} title={p.banned.title} subtitle={p.banned.subtitle} />
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-14 lg:gap-5">
            <div className="rounded-tile bg-paper p-6 sm:p-8">
              <h3 className="flex items-center gap-3 text-20 font-semibold tracking-heading text-ink">
                <span className="grid size-10 place-items-center rounded-full bg-white ring-1 ring-black/[0.05]">
                  <Check aria-hidden className="size-5 text-success" />
                </span>
                {common.allowed}
              </h3>
              <ul className="mt-6 grid gap-2">
                {send.allowed.map((item) => (
                  <li key={item} className="flex items-center gap-3 rounded-card bg-white px-4 py-3 text-16 text-ink">
                    <Check aria-hidden className="size-4 shrink-0 text-success" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-tile bg-ink p-6 text-white sm:p-8">
              <h3 className="flex items-center gap-3 text-20 font-semibold tracking-heading">
                <span className="grid size-10 place-items-center rounded-full bg-ink-soft">
                  <Ban aria-hidden className="size-5" />
                </span>
                {common.notAllowed}
              </h3>
              <ul className="mt-6 grid gap-2">
                {send.notAllowed.map((item) => (
                  <li key={item} className="flex items-center gap-3 rounded-card bg-ink-soft px-4 py-3 text-16 text-ink-muted">
                    <Ban aria-hidden className="size-4 shrink-0" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* reports */}
      <section aria-labelledby="report-title" className="py-12 lg:py-16">
        <PageContainer>
          <HomeHeading id="report-title" kicker={p.report.eyebrow} title={p.report.title} subtitle={p.report.subtitle} />
          <ol className="mt-12 grid gap-4 md:grid-cols-3 lg:mt-14 lg:gap-5">
            {p.report.steps.map((step, i) => (
              <li key={step.title} className="rounded-tile bg-paper p-6">
                <span className="grid size-10 place-items-center rounded-full bg-ink text-14 font-semibold text-white tabular-nums">
                  {formatNumber(i + 1, locale)}
                </span>
                <h3 className="mt-5 text-20 font-semibold tracking-heading text-ink">{step.title}</h3>
                <p className="mt-2 text-16 text-body">{step.desc}</p>
              </li>
            ))}
          </ol>
          <p className="mx-auto mt-6 flex w-fit items-center gap-3 rounded-full bg-paper px-5 py-3 text-16 font-medium text-ink">
            <PhoneCall aria-hidden className="size-5 shrink-0" /> {p.report.emergency}
          </p>
        </PageContainer>
      </section>

      <Faq t={t.home.faq} locale={locale} />
      <FinalCta t={t.home.finalCta} locale={locale} />
    </div>
  )
}
