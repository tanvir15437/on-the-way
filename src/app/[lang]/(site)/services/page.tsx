import type { Metadata } from "next"
import Image from "next/image"
import { BadgeCheck } from "lucide-react"
import { Faq } from "@/components/home/faq"
import { FinalCta } from "@/components/home/final-cta"
import { AvatarPhoto } from "@/components/shared/avatar-photo"
import { CheckCircle, GhostPillLink, Kicker, PageContainer, PillLink } from "@/components/site/kit"
import { navIcons, serviceKeys } from "@/components/site/nav-icons"
import { href } from "@/config/routes"
import { serviceVisuals } from "@/config/services"
import { getDictionary, getLocale } from "@/i18n/dictionaries"
import { formatNumber } from "@/lib/money"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary()
  return { title: t.nav.services, description: t.home.services.subtitle }
}

/**
 * All services on one page (reference: Aquora /services), in the home look:
 * photo hero → one card per service (cards stack as you scroll on desktop) → join card → FAQ.
 * Copy comes from the home dictionary so both pages say the same thing.
 */
export default async function ServicesPage() {
  const locale = await getLocale()
  const t = await getDictionary()
  const s = t.home.services

  return (
    <div className="bg-white">
      {/* hero: photo panel with the title over a dark fade */}
      <section aria-labelledby="services-title" className="px-2 pt-2 sm:px-4 lg:px-6">
        <div className="relative isolate overflow-hidden rounded-panel bg-ink">
          <Image
            src="/images/dummy/hero-travel.jpg"
            alt=""
            fill
            preload
            sizes="100vw"
            className="-z-10 object-cover object-[32%_50%]"
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/70 to-ink/40 lg:bg-gradient-to-r lg:from-ink/85 lg:via-ink/55 lg:to-ink/10" />
          <PageContainer className="pt-24 pb-14 sm:pb-16 lg:pt-28 lg:pb-20">
            <div className="max-w-2xl text-white">
              <Kicker tone="dark">{s.eyebrow}</Kicker>
              <h1 id="services-title" className="mt-4 type-hero text-balance">
                {s.title}
              </h1>
              <p className="mt-5 max-w-xl text-18 text-ink-muted">{s.subtitle}</p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <PillLink href={href(locale, "register")} tone="light">
                  {t.nav.cta}
                </PillLink>
                <GhostPillLink href={href(locale, "howItWorks")} tone="dark">
                  {t.home.hero.ctaSecondary}
                </GhostPillLink>
              </div>
            </div>
          </PageContainer>
        </div>
      </section>

      {/* services: one card each; on desktop each card sticks a little lower, so they stack */}
      <section aria-label={s.eyebrow} className="py-12 lg:py-16">
        <PageContainer>
          <ol className="grid gap-5 lg:gap-8">
            {serviceKeys.map((key, i) => {
              const item = s.items[key]
              const Icon = navIcons[key]
              const v = serviceVisuals[key]
              return (
                <li
                  key={key}
                  className="lg:sticky"
                  style={{ top: `calc(6.5rem + ${i} * 1.5rem)` }}
                >
                  <article
                    aria-labelledby={`service-${key}`}
                    className="grid gap-8 rounded-tile bg-white p-5 shadow-[0_1px_3px_rgb(0_0_0/0.04),0_16px_40px_-20px_rgb(0_0_0/0.18)] ring-1 ring-black/[0.06] sm:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center lg:gap-12 lg:p-8"
                  >
                    <div className="lg:py-4">
                      <div className="flex items-center gap-3">
                        <span className="grid size-11 place-items-center rounded-full bg-paper text-ink">
                          <Icon aria-hidden className="size-5" strokeWidth={1.8} />
                        </span>
                        <span className="text-14 font-semibold text-body tabular-nums">
                          {formatNumber(0, locale)}
                          {formatNumber(i + 1, locale)}
                        </span>
                      </div>
                      <h2 id={`service-${key}`} className="mt-6 font-display text-32 leading-[1.1] font-semibold text-ink lg:text-40">
                        {item.title}
                      </h2>
                      <p className="mt-4 text-18 text-body">{item.desc}</p>
                      <ul className="mt-6 grid gap-3">
                        {item.points.map((p) => (
                          <li key={p} className="flex items-center gap-3 text-16 text-ink">
                            <CheckCircle /> {p}
                          </li>
                        ))}
                      </ul>
                      <PillLink href={href(locale, key)} className="mt-8">
                        {item.cta}
                      </PillLink>
                    </div>

                    {/* photo with a sample post on it */}
                    <div className="relative aspect-[4/3] overflow-hidden rounded-card lg:aspect-[5/4]">
                      <Image src={v.photo} alt="" fill sizes="(min-width: 1024px) 40rem, 95vw" className="object-cover" />
                      <div
                        aria-hidden
                        className="absolute right-3 bottom-3 left-3 flex items-center gap-3 rounded-card bg-white p-3 shadow-lg shadow-black/10 sm:right-auto sm:w-96 sm:max-w-[calc(100%-1.5rem)]"
                      >
                        <AvatarPhoto who={v.who} size={40} />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-14 font-semibold text-ink">{item.post.title}</p>
                          <p className="flex min-w-0 items-center gap-1 text-12 text-body">
                            <BadgeCheck className="size-3.5 shrink-0 text-ink" />
                            <span className="truncate">
                              {item.post.name} · {item.post.meta}
                            </span>
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full bg-paper px-2.5 py-1 text-12 font-medium text-ink">{item.post.tag}</span>
                      </div>
                    </div>
                  </article>
                </li>
              )
            })}
          </ol>
        </PageContainer>
      </section>

      <Faq t={t.home.faq} locale={locale} />
      <FinalCta t={t.home.finalCta} locale={locale} />
    </div>
  )
}
