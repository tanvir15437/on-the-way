import Link from "next/link"
import { ArrowRight, BadgeCheck, Ban, Camera, Check, Lock, MessageCircle, ShieldCheck } from "lucide-react"
import { FinalCta } from "@/components/home/final-cta"
import { AvatarPhoto, type DummyPerson } from "@/components/shared/avatar-photo"
import { CheckCircle, GhostPillLink, HomeHeading, PageContainer, PillLink } from "@/components/site/kit"
import { navIcons, serviceKeys, type ServiceKey } from "@/components/site/nav-icons"
import { PageHero } from "@/components/site/page-hero"
import { FaqSection, NumberedSteps } from "@/components/site/sections"
import { href, type RouteKey } from "@/config/routes"
import { serviceVisuals } from "@/config/services"
import { getDictionary, getLocale } from "@/i18n/dictionaries"
import { formatTaka } from "@/lib/money"

// DUMMY people for the sample posts.
const people: DummyPerson[] = ["man1", "woman2", "man3", "woman1", "man2"]
const featureIcons = [BadgeCheck, Camera, ShieldCheck]
/** Where each service's main button goes: find a trip for send/ride, post a task for tasks/flat. */
const mainAction: Record<ServiceKey, RouteKey> = { send: "trips", ride: "trips", tasks: "newTask", flat: "newTask" }

/**
 * One template for the four services, in the home look:
 * inner-page hero → highlights strip → steps (#steps) → why it feels safe → good for / not allowed
 * → sample posts (messaging after log in) → questions → other services → join card.
 * Each service has its own fixed route (app/[lang]/(site)/services/<slug>), so the page reads no URL data.
 */
export async function ServicePage({ service: key }: { service: ServiceKey }) {
  const locale = await getLocale()
  const t = await getDictionary()
  const s = t.servicePages[key]
  const c = t.servicePages.common
  const v = serviceVisuals[key]

  return (
    <div className="bg-white">
      <PageHero id="service-title" kicker={s.eyebrow} title={s.title} subtitle={s.subtitle} photo={v.photo}>
        <PillLink href={href(locale, mainAction[key])} tone="light">
          {t.home.services.items[key].cta}
        </PillLink>
        <GhostPillLink href="#steps" tone="dark">
          {c.how}
        </GhostPillLink>
      </PageHero>

      {/* highlights */}
      <PageContainer>
        <ul className="grid gap-4 border-b border-line py-8 sm:grid-cols-3 sm:gap-6">
          {s.highlights.map((h) => (
            <li key={h} className="flex items-center gap-3 text-16 font-medium text-ink">
              <CheckCircle /> {h}
            </li>
          ))}
        </ul>
      </PageContainer>

      {/* steps */}
      <section id="steps" aria-labelledby="steps-title" className="scroll-mt-24 py-12 lg:py-16">
        <PageContainer>
          <HomeHeading id="steps-title" kicker={s.eyebrow} title={c.how} />
          <NumberedSteps steps={s.steps} locale={locale} className="mt-12 lg:mt-14" />
        </PageContainer>
      </section>

      {/* why it feels safe */}
      <section aria-labelledby="features-title" className="py-12 lg:py-16">
        <PageContainer>
          <HomeHeading id="features-title" kicker={t.nav.safety} title={c.features} />
          <ul className="mt-12 grid gap-4 md:grid-cols-3 lg:mt-14 lg:gap-5">
            {s.features.map((f, i) => {
              const Icon = featureIcons[i]
              return (
                <li key={f.title} className="rounded-tile border border-line p-6">
                  <span className="grid size-11 place-items-center rounded-full bg-paper text-ink">
                    <Icon aria-hidden className="size-5" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 text-20 font-semibold tracking-heading text-ink">{f.title}</h3>
                  <p className="mt-2 text-16 text-body">{f.desc}</p>
                </li>
              )
            })}
          </ul>

          {/* good for / not allowed (same cards as the Safety page) */}
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:mt-5 lg:gap-5">
            <div className="rounded-tile bg-paper p-6 sm:p-8">
              <h3 className="flex items-center gap-3 text-20 font-semibold tracking-heading text-ink">
                <span className="grid size-10 place-items-center rounded-full bg-white ring-1 ring-black/[0.05]">
                  <Check aria-hidden className="size-5 text-success" />
                </span>
                {c.allowed}
              </h3>
              <ul className="mt-6 grid gap-2">
                {s.allowed.map((item) => (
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
                {c.notAllowed}
              </h3>
              <ul className="mt-6 grid gap-2">
                {s.notAllowed.map((item) => (
                  <li key={item} className="flex items-center gap-3 rounded-card bg-ink-soft px-4 py-3 text-16 text-ink-muted">
                    <Ban aria-hidden className="size-4 shrink-0" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* sample posts */}
      <section aria-labelledby="posts-title" className="py-12 lg:py-16">
        <PageContainer>
          <HomeHeading id="posts-title" kicker={s.eyebrow} title={c.samples} subtitle={c.samplesNote} />
          <ul className="mt-12 grid gap-4 md:grid-cols-3 lg:mt-14 lg:gap-5">
            {s.posts.map((post, i) => (
              <li key={post.title} className="flex flex-col gap-5 rounded-tile bg-paper p-6">
                <div className="flex items-center gap-3">
                  <AvatarPhoto who={people[i % people.length]} size={40} />
                  <p className="flex items-center gap-1 font-semibold text-ink">
                    {post.name} <BadgeCheck aria-label={t.home.hero.card.verified} className="size-4" />
                  </p>
                </div>
                <div>
                  <h3 className="text-18 font-semibold text-ink">{post.title}</h3>
                  <p className="mt-1 text-14 text-body">{post.meta}</p>
                </div>
                <div className="mt-auto grid gap-4">
                  <div className="flex items-end justify-between gap-3 border-t border-line pt-4">
                    <span className="rounded-full bg-white px-3 py-1 text-12 font-medium text-ink">{post.tag}</span>
                    <span className="font-display text-24 leading-none font-semibold whitespace-nowrap text-ink tabular-nums lg:text-32">
                      {formatTaka(post.price * 100, locale)}
                    </span>
                  </div>
                  <Link
                    href={href(locale, "login")}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white text-14 font-medium text-ink transition-shadow hover:shadow-md hover:shadow-black/5"
                  >
                    <Lock aria-hidden className="size-4" /> <MessageCircle aria-hidden className="size-4" /> {c.locked}
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </PageContainer>
      </section>

      <FaqSection id="service-faq-title" kicker={s.eyebrow} title={c.faq} items={s.faq} />

      {/* other services */}
      <nav aria-labelledby="others-title" className="pb-12 lg:pb-16">
        <PageContainer>
          <h2 id="others-title" className="font-sans text-center text-18 font-medium text-ink">
            {c.others}
          </h2>
          <ul className="mt-6 grid gap-3 lg:grid-cols-3">
            {serviceKeys
              .filter((k) => k !== key)
              .map((k) => {
                const Icon = navIcons[k]
                return (
                  <li key={k}>
                    <Link
                      href={href(locale, k)}
                      className="group flex h-full items-center gap-4 rounded-tile border border-line p-5 transition-shadow hover:shadow-lg hover:shadow-black/5"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-paper text-ink">
                        <Icon aria-hidden className="size-5" strokeWidth={1.8} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-16 font-semibold text-ink">{t.nav.serviceItems[k].title}</span>
                        <span className="block text-14 text-body">{t.nav.serviceItems[k].desc}</span>
                      </span>
                      <ArrowRight aria-hidden className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                )
              })}
          </ul>
        </PageContainer>
      </nav>

      <FinalCta t={t.home.finalCta} locale={locale} />
    </div>
  )
}
