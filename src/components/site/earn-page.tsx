import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Info } from "lucide-react"
import { FinalCta } from "@/components/home/final-cta"
import { CheckCircle, GhostPillLink, HomeHeading, PageContainer, PillLink } from "@/components/site/kit"
import { PageHero } from "@/components/site/page-hero"
import { BreakdownCard, FaqSection, NumberedSteps } from "@/components/site/sections"
import { href } from "@/config/routes"
import { getDictionary, getLocale } from "@/i18n/dictionaries"
import { previewBreakdown } from "@/lib/money"

export type EarnKind = "worker" | "traveller"

// DUMMY photos until real ones exist.
const visuals: Record<EarnKind, { hero: string; side: string; other: EarnKind }> = {
  worker: { hero: "/images/dummy/local-task.jpg", side: "/images/dummy/flat-visit.jpg", other: "traveller" },
  traveller: { hero: "/images/dummy/earn-travel.jpg", side: "/images/dummy/ride-bike.jpg", other: "worker" },
}

const routeKey = { worker: "becomeWorker", traveller: "becomeTraveller" } as const

/**
 * One template for both earn pages: inner-page hero → what you can do → how to start (4 steps)
 * → what you keep (worked example at 7%) next to what you need → questions → the other way to earn → join card.
 */
export async function EarnPage({ kind }: { kind: EarnKind }) {
  const locale = await getLocale()
  const t = await getDictionary()
  const c = t.earnPages.common
  const p = t.earnPages[kind]
  const v = visuals[kind]
  const other = t.earnPages[v.other]
  const b = previewBreakdown(p.example.price * 100)

  return (
    <div className="bg-white">
      <PageHero id={`${kind}-title`} kicker={p.eyebrow} title={p.title} subtitle={p.subtitle} photo={v.hero}>
        <PillLink href={href(locale, "register")} tone="light">
          {c.cta}
        </PillLink>
        <GhostPillLink href={href(locale, "fees")} tone="dark">
          {t.nav.fees}
        </GhostPillLink>
      </PageHero>

      {/* what you can do: list beside a photo */}
      <section aria-labelledby={`${kind}-skills-title`} className="py-12 lg:py-16">
        <PageContainer className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-24">
          <div>
            <HomeHeading id={`${kind}-skills-title`} kicker={p.eyebrow} title={c.skills} align="start" />
            <ul className="mt-8 grid gap-2 sm:grid-cols-2">
              {p.skills.map((skill) => (
                <li key={skill} className="flex items-center gap-3 rounded-card bg-paper px-4 py-3 text-16 text-ink">
                  <CheckCircle /> {skill}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[9/8] overflow-hidden rounded-card">
            <Image src={v.side} alt="" fill sizes="(min-width: 1024px) 45vw, 95vw" className="object-cover" />
          </div>
        </PageContainer>
      </section>

      {/* how to start */}
      <section aria-labelledby={`${kind}-how-title`} className="py-12 lg:py-16">
        <PageContainer>
          <HomeHeading id={`${kind}-how-title`} kicker={t.home.how.eyebrow} title={c.how} />
          <NumberedSteps steps={p.steps} locale={locale} className="mt-12 lg:mt-14" />
        </PageContainer>
      </section>

      {/* what you keep + what you need */}
      <section aria-labelledby={`${kind}-keep-title`} className="py-12 lg:py-16">
        <PageContainer className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-24">
          <div>
            <HomeHeading id={`${kind}-keep-title`} kicker={t.nav.fees} title={c.keep} subtitle={c.keepSubtitle} align="start" />
            <h3 className="mt-10 text-20 font-semibold tracking-heading text-ink">{c.needs}</h3>
            <ul className="mt-4 grid gap-3">
              {p.needs.map((need) => (
                <li key={need} className="flex items-center gap-3 text-16 text-ink">
                  <CheckCircle /> {need}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <BreakdownCard
              title={p.example.title}
              tone="dark"
              locale={locale}
              lines={[
                { label: c.price, poisha: b.price },
                { label: c.fee, poisha: b.workerFee, sign: "−" },
              ]}
              total={{ label: c.youGet, poisha: b.workerGets }}
            />
            <p className="mt-4 flex items-center gap-2 text-14 text-body">
              <Info aria-hidden className="size-4 shrink-0" /> {t.common.testMode}
            </p>
          </div>
        </PageContainer>
      </section>

      <FaqSection id={`${kind}-faq-title`} kicker={p.eyebrow} title={c.faq} items={p.faq} />

      {/* the other way to earn */}
      <section aria-labelledby={`${kind}-other-title`} className="pb-12 lg:pb-16">
        <PageContainer>
          <Link
            href={href(locale, routeKey[v.other])}
            className="group flex flex-col gap-4 rounded-tile border border-line p-6 transition-shadow hover:shadow-lg hover:shadow-black/5 sm:flex-row sm:items-center sm:justify-between sm:p-8"
          >
            <span>
              <span className="block text-16 font-medium text-body">
                <span aria-hidden>/</span>
                {c.other}
              </span>
              <span id={`${kind}-other-title`} className="mt-2 block font-display text-32 leading-[1.1] font-semibold text-ink">
                {other.eyebrow}
              </span>
              <span className="mt-2 block max-w-xl text-16 text-body">{other.subtitle}</span>
            </span>
            <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-white">
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </PageContainer>
      </section>

      <FinalCta t={t.home.finalCta} locale={locale} />
    </div>
  )
}
