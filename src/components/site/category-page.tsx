import Link from "next/link"
import { ArrowRight, BadgeCheck, Info, Lock, MapPin, MessageCircle, Star } from "lucide-react"
import { FinalCta } from "@/components/home/final-cta"
import { AvatarPhoto } from "@/components/shared/avatar-photo"
import { CheckCircle, GhostPillLink, HomeHeading, PageContainer, PillLink } from "@/components/site/kit"
import { PageHero } from "@/components/site/page-hero"
import { NumberedSteps } from "@/components/site/sections"
import { categoryRoute, categorySlugs, categoryVisuals, type CategorySlug } from "@/config/categories"
import { href } from "@/config/routes"
import { getDictionary, getLocale } from "@/i18n/dictionaries"
import { formatNumber, formatTaka } from "@/lib/money"

/**
 * One template for the popular task categories: inner-page hero → what's included next to the typical price
 * → sample people nearby (messaging after log in) → how it works (the service's steps) → other categories → join card.
 */
export async function CategoryPage({ slug }: { slug: CategorySlug }) {
  const locale = await getLocale()
  const t = await getDictionary()
  const c = t.categoryPages.common
  const p = t.categoryPages.items[slug]
  const v = categoryVisuals[slug]
  const workers = v.workers.map((i) => t.findPage.workers.items[i])

  return (
    <div className="bg-white">
      <PageHero id="category-title" kicker={p.name} title={p.title} subtitle={p.subtitle} photo={v.photo}>
        <PillLink href={href(locale, "newTask")} tone="light">
          {c.post}
        </PillLink>
        <GhostPillLink href={href(locale, "workers")} tone="dark">
          {c.find}
        </GhostPillLink>
      </PageHero>

      {/* included + price */}
      <section aria-labelledby="included-title" className="py-12 lg:py-16">
        <PageContainer className="grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-5">
          <div className="rounded-tile bg-paper p-6 sm:p-8">
            <h2 id="included-title" className="font-display text-32 leading-[1.1] font-semibold text-ink">
              {c.included}
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {p.included.map((item) => (
                <li key={item} className="flex items-center gap-3 text-16 text-ink">
                  <CheckCircle /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col rounded-tile bg-ink p-6 text-white sm:p-8">
            <p className="text-16 font-medium text-ink-muted">{c.price}</p>
            <p className="mt-3 font-display text-40 leading-none font-semibold tabular-nums lg:text-48">
              {formatTaka(p.min * 100, locale)} – {formatTaka(p.max * 100, locale)}
            </p>
            <p className="mt-4 flex gap-2 text-14 text-ink-muted">
              <Info aria-hidden className="mt-0.5 size-4 shrink-0" /> {c.priceNote}
            </p>
            <PillLink href={href(locale, "newTask")} tone="light" className="mt-8 self-start">
              {c.post}
            </PillLink>
          </div>
        </PageContainer>
      </section>

      {/* people nearby */}
      <section aria-labelledby="people-title" className="py-12 lg:py-16">
        <PageContainer>
          <HomeHeading id="people-title" kicker={c.find} title={c.people} subtitle={c.peopleNote} />
          <ul className="mt-12 grid gap-4 md:grid-cols-3 lg:mt-14 lg:gap-5">
            {workers.map((w, i) => (
              <li key={w.name} className="flex flex-col gap-5 rounded-tile bg-paper p-6">
                <div className="flex items-center gap-3">
                  <AvatarPhoto who={v.people[i]} size={48} />
                  <div className="min-w-0">
                    <p className="flex items-center gap-1 text-18 font-semibold text-ink">
                      {w.name} <BadgeCheck aria-label={t.home.hero.card.verified} className="size-4" />
                    </p>
                    <p className="text-16 text-ink">{w.skill}</p>
                  </div>
                </div>
                <div className="grid gap-1 text-14">
                  <p className="flex items-center gap-1.5 text-body">
                    <MapPin aria-hidden className="size-3.5 shrink-0" /> {w.area}
                  </p>
                  <p className="flex items-center gap-1.5 text-ink">
                    <Star aria-hidden className="size-4 fill-ink" />
                    <span className="font-semibold">{formatNumber(w.rating, locale)}</span>
                    <span className="text-body">· {t.findPage.workers.jobs.replace("{n}", formatNumber(w.jobs, locale))}</span>
                  </p>
                </div>
                <Link
                  href={href(locale, "login")}
                  className="mt-auto inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white text-14 font-medium text-ink transition-shadow hover:shadow-md hover:shadow-black/5"
                >
                  <Lock aria-hidden className="size-4" /> <MessageCircle aria-hidden className="size-4" /> {t.findPage.message}
                </Link>
              </li>
            ))}
          </ul>
        </PageContainer>
      </section>

      {/* how it works */}
      <section aria-labelledby="category-how-title" className="py-12 lg:py-16">
        <PageContainer>
          <HomeHeading id="category-how-title" kicker={p.name} title={c.how} />
          <NumberedSteps steps={t.servicePages[v.service].steps} locale={locale} className="mt-12 lg:mt-14" />
        </PageContainer>
      </section>

      {/* other categories */}
      <nav aria-labelledby="others-title" className="pb-12 lg:pb-16">
        <PageContainer>
          <h2 id="others-title" className="font-sans text-center text-18 font-medium text-ink">
            {c.others}
          </h2>
          <ul className="mt-6 flex flex-wrap justify-center gap-3">
            {categorySlugs
              .filter((s) => s !== slug)
              .map((s) => (
                <li key={s}>
                  <Link
                    href={href(locale, categoryRoute[s])}
                    className="group inline-flex h-14 items-center gap-2.5 rounded-full bg-paper px-6 text-18 font-semibold text-ink transition-colors hover:bg-paper-strong"
                  >
                    {t.categoryPages.items[s].name}
                    <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
          </ul>
        </PageContainer>
      </nav>

      <FinalCta t={t.home.finalCta} locale={locale} />
    </div>
  )
}
