import type { Metadata } from "next"
import Link from "next/link"
import { MessageCircle } from "lucide-react"
import { FinalCta } from "@/components/home/final-cta"
import { GhostPillLink, PageContainer, PillLink } from "@/components/site/kit"
import { navIcons, serviceKeys } from "@/components/site/nav-icons"
import { PageHero } from "@/components/site/page-hero"
import { QuestionList, type QA } from "@/components/site/sections"
import { href } from "@/config/routes"
import { getDictionary, getLocale } from "@/i18n/dictionaries"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary()
  return { title: t.nav.faq, description: t.faqPage.subtitle }
}

/**
 * Every question on one page, grouped by topic: getting started (home FAQ), account, money (fees page),
 * then one group per service (from the service pages). Topic list sticks on the left on desktop,
 * and is a row of chips on smaller screens. Ends with a "still have a question?" card and the join card.
 */
export default async function FaqPage() {
  const locale = await getLocale()
  const t = await getDictionary()
  const p = t.faqPage

  const groups: { id: string; title: string; items: QA[]; icon?: (typeof navIcons)[keyof typeof navIcons] }[] = [
    { id: "general", title: p.groups.general, items: t.home.faq.items },
    { id: "account", title: p.groups.account, items: p.account },
    { id: "money", title: p.groups.money, items: t.feesPage.faq },
    ...serviceKeys.map((key) => ({
      id: key,
      title: t.servicePages[key].eyebrow,
      items: t.servicePages[key].faq,
      icon: navIcons[key],
    })),
  ]

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: groups.flatMap((g) =>
      g.items.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
    ),
  }

  return (
    <div className="bg-white">
      <PageHero id="faq-page-title" kicker={t.nav.faq} title={p.title} subtitle={p.subtitle} photo="/images/dummy/ride-bike.jpg">
        <PillLink href={href(locale, "contact")} tone="light">
          {p.contact.cta}
        </PillLink>
        <GhostPillLink href={href(locale, "safety")} tone="dark">
          {t.nav.safety}
        </GhostPillLink>
      </PageHero>

      <section aria-label={p.title} className="py-12 lg:py-16">
        <PageContainer className="grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
          {/* topics */}
          <nav aria-label={p.jump} className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-16 font-medium text-body">
              <span aria-hidden>/</span>
              {p.jump}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {groups.map((g) => (
                <li key={g.id}>
                  <Link
                    href={`#${g.id}`}
                    className="inline-flex min-h-tap items-center rounded-full bg-paper px-4 text-16 font-medium text-ink transition-colors hover:bg-paper-strong lg:w-full lg:bg-transparent lg:hover:bg-paper"
                  >
                    {g.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* groups */}
          <div className="grid gap-14 lg:gap-16">
            {groups.map((g) => {
              const Icon = g.icon
              return (
                <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-28">
                  <h2 id={`${g.id}-title`} className="flex items-center gap-3 font-display text-32 leading-[1.1] font-semibold text-ink lg:text-40">
                    {Icon && (
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-paper">
                        <Icon aria-hidden className="size-5" strokeWidth={1.8} />
                      </span>
                    )}
                    {g.title}
                  </h2>
                  <QuestionList items={g.items} idPrefix={`${g.id}-`} className="mx-0 mt-6 max-w-none" />
                </section>
              )
            })}

            {/* still stuck */}
            <div className="flex flex-col items-start gap-6 rounded-tile bg-paper p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-ink ring-1 ring-black/[0.05]">
                  <MessageCircle aria-hidden className="size-5" strokeWidth={1.8} />
                </span>
                <div>
                  <h2 className="font-sans text-20 font-semibold tracking-heading text-ink">{p.contact.title}</h2>
                  <p className="mt-1 text-16 text-body">{p.contact.desc}</p>
                </div>
              </div>
              <PillLink href={href(locale, "contact")}>{p.contact.cta}</PillLink>
            </div>
          </div>
        </PageContainer>
      </section>

      <FinalCta t={t.home.finalCta} locale={locale} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </div>
  )
}
