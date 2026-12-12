import type { Metadata } from "next"
import { BadgeCheck, Check, HandCoins, LifeBuoy, Lock, Wallet } from "lucide-react"
import { FinalCta } from "@/components/home/final-cta"
import { CheckCircle, GhostPillLink, HomeHeading, PageContainer, PillLink } from "@/components/site/kit"
import { PageHero } from "@/components/site/page-hero"
import { BreakdownCard, FaqSection } from "@/components/site/sections"
import { href } from "@/config/routes"
import { getDictionary, getLocale } from "@/i18n/dictionaries"
import { previewBreakdown } from "@/lib/money"
import { cn } from "@/lib/utils"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary()
  return { title: t.nav.fees, description: t.feesPage.subtitle }
}

const coverIcons = [BadgeCheck, Lock, LifeBuoy]

/**
 * Fees, on one page: inner-page hero → the two fees side by side → a worked example from both sides (#example)
 * → what is always free → what the fee pays for → fee questions → join card.
 * Rates come from lib/money (the brief); the example is a preview, never a real charge.
 */
export default async function FeesPage() {
  const locale = await getLocale()
  const t = await getDictionary()
  const p = t.feesPage
  const ex = p.example
  // DUMMY example: the 400 tk fan repair from the home board.
  const b = previewBreakdown(400 * 100)

  const sides = [
    { key: "customer", side: p.sides.customer, Icon: Wallet, dark: false },
    { key: "member", side: p.sides.member, Icon: HandCoins, dark: true },
  ] as const

  return (
    <div className="bg-white">
      <PageHero id="fees-title" kicker={t.nav.fees} title={p.title} subtitle={p.subtitle} photo="/images/dummy/city-day.jpg">
        <PillLink href={href(locale, "register")} tone="light">
          {t.nav.cta}
        </PillLink>
        <GhostPillLink href="#example" tone="dark">
          {p.jump}
        </GhostPillLink>
      </PageHero>

      {/* the two fees */}
      <section aria-labelledby="sides-title" className="py-12 lg:py-16">
        <PageContainer>
          <HomeHeading id="sides-title" kicker={p.sides.eyebrow} title={p.sides.title} subtitle={p.sides.subtitle} />
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-14 lg:gap-5">
            {sides.map(({ key, side, Icon, dark }) => (
              <article
                key={key}
                aria-labelledby={`fee-${key}`}
                className={cn("flex flex-col rounded-tile p-6 sm:p-8", dark ? "bg-ink text-white" : "bg-paper text-ink")}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className={cn("inline-flex items-center gap-2 text-16 font-medium", dark ? "text-ink-muted" : "text-body")}>
                    <Icon aria-hidden className="size-5" strokeWidth={1.8} /> {side.label}
                  </span>
                  <span className="font-display text-56 leading-none font-semibold tabular-nums">{side.rate}</span>
                </div>
                <h3 id={`fee-${key}`} className="mt-8 font-display text-32 leading-[1.1] font-semibold">
                  {side.title}
                </h3>
                <p className={cn("mt-3 text-16", dark ? "text-ink-muted" : "text-body")}>{side.desc}</p>
                <ul className="mt-6 grid gap-3">
                  {side.points.map((point) => (
                    <li key={point} className="flex items-center gap-3 text-16">
                      <CheckCircle tone={dark ? "dark" : "light"} /> {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </PageContainer>
      </section>

      {/* worked example */}
      <section id="example" aria-labelledby="example-title" className="scroll-mt-24 py-12 lg:py-16">
        <PageContainer>
          <HomeHeading id="example-title" kicker={ex.eyebrow} title={ex.title} subtitle={ex.subtitle} />
          <div className="mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-2 lg:mt-14 lg:gap-5">
            <BreakdownCard
              title={ex.customerTitle}
              locale={locale}
              lines={[
                { label: ex.price, poisha: b.price },
                { label: ex.clientFee, poisha: b.clientFee, sign: "+" },
              ]}
              total={{ label: ex.clientPays, poisha: b.clientPays }}
              note={t.money.heldNote}
            />
            <BreakdownCard
              title={ex.memberTitle}
              tone="dark"
              locale={locale}
              lines={[
                { label: ex.price, poisha: b.price },
                { label: ex.workerFee, poisha: b.workerFee, sign: "−" },
              ]}
              total={{ label: ex.workerGets, poisha: b.workerGets }}
              note={t.common.testMode}
            />
          </div>
        </PageContainer>
      </section>

      {/* always free + what the fee pays for */}
      <section aria-labelledby="free-title" className="py-12 lg:py-16">
        <PageContainer className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16">
          <div>
            <HomeHeading id="free-title" kicker={p.free.eyebrow} title={p.free.title} align="start" />
            <ul className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {p.free.items.map((item) => (
                <li key={item} className="flex items-center gap-3 rounded-card bg-paper px-4 py-3 text-16 text-ink">
                  <Check aria-hidden className="size-4 shrink-0 text-success" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <HomeHeading id="covers-title" kicker={p.covers.eyebrow} title={p.covers.title} subtitle={p.covers.subtitle} align="start" />
            <ul className="mt-8 grid gap-4">
              {p.covers.items.map((item, i) => {
                const Icon = coverIcons[i]
                return (
                  <li key={item.title} className="flex gap-5 rounded-tile border border-line p-6">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-paper text-ink">
                      <Icon aria-hidden className="size-5" strokeWidth={1.8} />
                    </span>
                    <div>
                      <h3 className="text-20 font-semibold tracking-heading text-ink">{item.title}</h3>
                      <p className="mt-1 text-16 text-body">{item.desc}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </PageContainer>
      </section>

      <FaqSection id="fees-faq-title" kicker={t.nav.faq} title={t.faqPage.groups.money} items={p.faq} />
      <FinalCta t={t.home.finalCta} locale={locale} />
    </div>
  )
}
