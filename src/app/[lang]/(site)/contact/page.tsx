import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Building2, Flag, Info, Mail, Phone, PhoneCall } from "lucide-react"
import { ContactForm } from "@/components/site/contact-form"
import { GhostPillLink, HomeHeading, PageContainer, PillLink } from "@/components/site/kit"
import { PageHero } from "@/components/site/page-hero"
import { href, type RouteKey } from "@/config/routes"
import { getDictionary, getLocale } from "@/i18n/dictionaries"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary()
  return { title: t.nav.contact, description: t.contactPage.subtitle }
}

/** One icon per channel, same order as `channels.items` (phone, email, office, in the app). */
const channelIcons = [Phone, Mail, Building2, Flag]

/**
 * Contact, on one page: inner-page hero → four ways to reach us (DUMMY details, marked as samples)
 * → message form (#message) with quick answers and the emergency note beside it.
 */
export default async function ContactPage() {
  const locale = await getLocale()
  const t = await getDictionary()
  const p = t.contactPage

  const quick: [string, RouteKey][] = [
    [p.quick.faq, "faq"],
    [p.quick.safety, "safety"],
    [p.quick.fees, "fees"],
  ]

  return (
    <div className="bg-white">
      <PageHero id="contact-title" kicker={t.nav.contact} title={p.title} subtitle={p.subtitle} photo="/images/dummy/flat-visit.jpg">
        <PillLink href="#message" tone="light">
          {p.form.title}
        </PillLink>
        <GhostPillLink href={href(locale, "faq")} tone="dark">
          {t.nav.faq}
        </GhostPillLink>
      </PageHero>

      {/* channels */}
      <section aria-labelledby="channels-title" className="py-12 lg:py-16">
        <PageContainer>
          <HomeHeading id="channels-title" kicker={p.channels.eyebrow} title={p.channels.title} />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-5">
            {p.channels.items.map((item, i) => {
              const Icon = channelIcons[i]
              return (
                <li key={item.label} className="rounded-tile bg-paper p-6">
                  <span className="grid size-11 place-items-center rounded-full bg-white text-ink ring-1 ring-black/[0.05]">
                    <Icon aria-hidden className="size-5" strokeWidth={1.8} />
                  </span>
                  <p className="mt-5 text-14 font-medium text-body">{item.label}</p>
                  <p className="mt-1 text-18 font-semibold tracking-heading [overflow-wrap:anywhere] text-ink">{item.value}</p>
                  <p className="mt-2 text-16 text-body">{item.note}</p>
                </li>
              )
            })}
          </ul>
          <p className="mt-6 flex items-center justify-center gap-2 text-14 text-body">
            <Info aria-hidden className="size-4 shrink-0" /> {p.sample}
          </p>
        </PageContainer>
      </section>

      {/* form + quick answers */}
      <section id="message" aria-labelledby="message-title" className="scroll-mt-24 pt-12 pb-16 lg:pt-16 lg:pb-24">
        <PageContainer className="grid gap-12 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <HomeHeading id="message-title" kicker={p.form.eyebrow} title={p.form.title} subtitle={p.form.subtitle} align="start" />
            <div className="mt-10">
              <ContactForm t={p.form} />
            </div>
          </div>

          <aside className="grid content-start gap-4 lg:pt-44">
            <nav aria-labelledby="quick-title" className="rounded-tile bg-paper p-6">
              <h2 id="quick-title" className="font-sans text-20 font-semibold tracking-heading text-ink">
                {p.quick.title}
              </h2>
              <ul className="mt-4 grid gap-2">
                {quick.map(([label, key]) => (
                  <li key={key}>
                    <Link
                      href={href(locale, key)}
                      className="group flex min-h-tap items-center justify-between gap-4 rounded-card bg-white px-4 py-3 text-16 font-medium text-ink ring-1 ring-black/[0.04] transition-shadow hover:shadow-md hover:shadow-black/5"
                    >
                      {label}
                      <ArrowRight aria-hidden className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <p className="flex gap-3 rounded-tile bg-ink p-6 text-16 font-medium text-white">
              <PhoneCall aria-hidden className="mt-0.5 size-5 shrink-0" /> {t.safetyPage.report.emergency}
            </p>
          </aside>
        </PageContainer>
      </section>
    </div>
  )
}
