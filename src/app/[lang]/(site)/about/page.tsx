import type { Metadata } from "next"
import Image from "next/image"
import { BadgeCheck, Bike, GraduationCap, Handshake, MapPin, ReceiptText, Wrench } from "lucide-react"
import { FinalCta } from "@/components/home/final-cta"
import { Stories } from "@/components/home/stories"
import { GhostPillLink, HomeHeading, PageContainer, PillLink } from "@/components/site/kit"
import { PageHero } from "@/components/site/page-hero"
import { href } from "@/config/routes"
import { getDictionary, getLocale } from "@/i18n/dictionaries"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary()
  return { title: t.nav.about, description: t.aboutPage.subtitle }
}

/** One icon per value and per audience, in the same order as the dictionary lists. */
const valueIcons = [BadgeCheck, ReceiptText, MapPin, Handshake]
const whoIcons = [GraduationCap, Bike, Wrench]

/**
 * About, on one page: inner-page hero → why we exist (text + photo) → what we believe → who it's for
 * → example stories (home) → join card.
 */
export default async function AboutPage() {
  const locale = await getLocale()
  const t = await getDictionary()
  const p = t.aboutPage

  return (
    <div className="bg-white">
      <PageHero
        id="about-title"
        kicker={t.nav.about}
        title={p.title}
        subtitle={p.subtitle}
        photo="/images/dummy/city.jpg"
      >
        <PillLink href={href(locale, "register")} tone="light">
          {t.nav.cta}
        </PillLink>
        <GhostPillLink href={href(locale, "howItWorks")} tone="dark">
          {t.home.hero.ctaSecondary}
        </GhostPillLink>
      </PageHero>

      {/* story */}
      <section aria-labelledby="story-title" className="py-12 lg:py-16">
        <PageContainer className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-24">
          <div>
            <HomeHeading id="story-title" kicker={p.story.eyebrow} title={p.story.title} align="start" />
            <div className="mt-6 grid gap-4 text-18 text-body">
              {p.story.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>
          <div className="relative aspect-[9/8] overflow-hidden rounded-card">
            <Image src="/images/dummy/send-documents.jpg" alt="" fill sizes="(min-width: 1024px) 45vw, 95vw" className="object-cover" />
          </div>
        </PageContainer>
      </section>

      {/* values */}
      <section aria-labelledby="values-title" className="py-12 lg:py-16">
        <PageContainer>
          <HomeHeading id="values-title" kicker={p.values.eyebrow} title={p.values.title} />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-5">
            {p.values.items.map((item, i) => {
              const Icon = valueIcons[i]
              return (
                <li key={item.title} className="rounded-tile bg-paper p-6">
                  <span className="grid size-11 place-items-center rounded-full bg-white text-ink ring-1 ring-black/[0.05]">
                    <Icon aria-hidden className="size-5" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 text-20 font-semibold tracking-heading text-ink">{item.title}</h3>
                  <p className="mt-2 text-16 text-body">{item.desc}</p>
                </li>
              )
            })}
          </ul>
        </PageContainer>
      </section>

      {/* who it's for: the home "earn" row look, divider on top */}
      <section aria-labelledby="who-title" className="py-12 lg:py-16">
        <PageContainer>
          <HomeHeading id="who-title" kicker={p.who.eyebrow} title={p.who.title} />
          <ul className="mt-12 grid gap-10 border-t border-line pt-12 sm:grid-cols-3 sm:gap-8 lg:mt-14">
            {p.who.items.map((item, i) => {
              const Icon = whoIcons[i]
              return (
                <li key={item.title} className="text-center">
                  <span className="mx-auto grid size-14 place-items-center rounded-full bg-paper text-ink">
                    <Icon aria-hidden className="size-6" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-5 text-24 font-semibold text-ink">{item.title}</h3>
                  <p className="mx-auto mt-2 max-w-xs text-16 text-body">{item.desc}</p>
                </li>
              )
            })}
          </ul>
        </PageContainer>
      </section>

      <Stories t={t.home.stories} exampleLabel={t.common.example} />
      <FinalCta t={t.home.finalCta} locale={locale} />
    </div>
  )
}
