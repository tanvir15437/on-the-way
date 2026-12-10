import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, BadgeCheck, Camera, Check, Lock, MessageCircle, ShieldCheck, X } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { FinalCta } from "@/components/home/final-cta"
import { AvatarPhoto, type DummyPerson } from "@/components/shared/avatar-photo"
import { ButtonLink } from "@/components/site/button-link"
import { Container, Eyebrow, Section, SectionHeading } from "@/components/site/container"
import { navIcons, serviceKeys } from "@/components/site/nav-icons"
import { href } from "@/config/routes"
import { serviceSlugs, serviceVisuals } from "@/config/services"
import { getDictionary, getLocale } from "@/i18n/dictionaries"
import { formatNumber, formatTaka } from "@/lib/money"

export function generateStaticParams() {
  return Object.keys(serviceSlugs).map((service) => ({ service }))
}

export async function generateMetadata({ params }: PageProps<"/[lang]/services/[service]">): Promise<Metadata> {
  const key = serviceSlugs[(await params).service]
  if (!key) return {}
  const t = await getDictionary()
  return { title: t.servicePages[key].eyebrow, description: t.servicePages[key].subtitle }
}

const people: DummyPerson[] = ["man1", "woman2", "man3", "woman1", "man2"]
const featureIcons = [BadgeCheck, Camera, ShieldCheck]

/** One template for all four services: hero, steps, safety, sample posts, FAQ, other services. */
export default async function ServicePage({ params }: PageProps<"/[lang]/services/[service]">) {
  const key = serviceSlugs[(await params).service]
  if (!key) notFound()

  const locale = await getLocale()
  const t = await getDictionary()
  const s = t.servicePages[key]
  const c = t.servicePages.common
  const v = serviceVisuals[key]
  const Icon = navIcons[key]
  const first = s.posts[0]

  return (
    <>
      {/* hero */}
      <section id="hero" aria-labelledby="service-title">
        <Container className="grid items-center gap-12 pt-10 pb-16 md:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pb-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-md border bg-card px-2.5 py-1 text-12 font-medium">
              <Icon aria-hidden className="size-4 text-primary" /> {s.eyebrow}
            </p>
            <h1 id="service-title" className="mt-5 type-h1 text-balance">
              {s.title}
            </h1>
            <p className="mt-5 max-w-xl type-body-lg text-muted-foreground">{s.subtitle}</p>
            <ul className="mt-6 grid gap-2">
              {s.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2">
                  <Check aria-hidden className="size-4 text-primary" /> {h}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={href(locale, "register")}>{c.cta}</ButtonLink>
              <ButtonLink href={href(locale, "login")} variant="outline" arrow={false}>
                {c.login}
              </ButtonLink>
            </div>
          </div>

          <div aria-hidden className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border lg:aspect-[5/5]">
              <Image src={v.photo} alt="" fill priority sizes="(min-width: 1024px) 45vw, 95vw" className="object-cover" />
            </div>
            <div className="absolute right-3 -bottom-6 left-3 rounded-xl border bg-card p-4 shadow-xl shadow-black/10 sm:right-auto sm:-left-6 sm:w-96">
              <div className="flex items-center gap-3">
                <AvatarPhoto who={v.who} size={40} />
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1 text-14 font-semibold">
                    {first.name} <BadgeCheck className="size-4 text-primary" />
                  </p>
                  <p className="truncate text-12 text-muted-foreground">{first.meta}</p>
                </div>
                <p className="font-semibold tabular-nums">{formatTaka(first.price * 100, locale)}</p>
              </div>
              <p className="mt-3 rounded-lg bg-surface p-3 text-14 font-medium">{first.title}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* steps */}
      <Section aria-labelledby="steps-title" className="border-t bg-card">
        <Container>
          <SectionHeading id="steps-title" eyebrow={s.eyebrow} title={c.how} />
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {s.steps.map((step, i) => (
              <li key={step.title} className="relative rounded-xl border bg-background p-6">
                <span className="flex size-10 items-center justify-center rounded-lg bg-foreground text-14 font-semibold text-background tabular-nums">
                  {formatNumber(i + 1, locale)}
                </span>
                <h3 className="font-sans mt-6 text-20 font-semibold">{step.title}</h3>
                <p className="mt-2 text-muted-foreground">{step.desc}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* safety + rules */}
      <Section aria-labelledby="features-title" className="bg-surface">
        <Container>
          <SectionHeading id="features-title" title={c.features} />
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {s.features.map((f, i) => {
              const F = featureIcons[i]
              return (
                <li key={f.title} className="rounded-xl border bg-card p-6">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-primary-soft text-primary">
                    <F aria-hidden className="size-5" />
                  </span>
                  <h3 className="font-sans mt-5 text-20 font-semibold">{f.title}</h3>
                  <p className="mt-2 text-muted-foreground">{f.desc}</p>
                </li>
              )
            })}
          </ul>
          <div className="mt-4 grid overflow-hidden rounded-xl border bg-card md:grid-cols-2">
            <div className="p-6 lg:p-8">
              <h3 className="font-semibold">{c.allowed}</h3>
              <ul className="mt-4 grid gap-3">
                {s.allowed.map((a) => (
                  <li key={a} className="flex items-center gap-3">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-success-soft text-success">
                      <Check aria-hidden className="size-3.5" />
                    </span>
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t p-6 md:border-t-0 md:border-l lg:p-8">
              <h3 className="font-semibold">{c.notAllowed}</h3>
              <ul className="mt-4 grid gap-3">
                {s.notAllowed.map((a) => (
                  <li key={a} className="flex items-center gap-3">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-danger-soft text-danger">
                      <X aria-hidden className="size-3.5" />
                    </span>
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      {/* sample posts */}
      <Section aria-labelledby="posts-title">
        <Container>
          <SectionHeading id="posts-title" title={c.samples} subtitle={c.samplesNote} />
          <ul className="mx-auto mt-12 max-w-4xl divide-y overflow-hidden rounded-xl border bg-card">
            {s.posts.map((post, i) => (
              <li key={post.title} className="grid gap-3 p-4 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-6 sm:p-5">
                <div className="flex items-start gap-3">
                  <AvatarPhoto who={people[i % people.length]} size={40} />
                  <div className="min-w-0">
                    <p className="flex items-center gap-1 text-14 font-semibold">
                      {post.name} <BadgeCheck aria-hidden className="size-4 text-primary" />
                    </p>
                    <p className="mt-1 font-semibold">{post.title}</p>
                    <p className="text-14 text-muted-foreground">
                      {post.meta} · {post.tag}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <p className="text-18 font-semibold tabular-nums">{formatTaka(post.price * 100, locale)}</p>
                  <Link
                    href={href(locale, "login")}
                    className="inline-flex min-h-tap items-center gap-1.5 rounded-lg border px-3 text-14 font-medium hover:bg-surface"
                  >
                    <Lock aria-hidden className="size-3.5" />
                    <MessageCircle aria-hidden className="size-4" /> {c.locked}
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* faq + other services */}
      <Section aria-labelledby="service-faq-title" className="bg-surface">
        <Container className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <Eyebrow>{s.eyebrow}</Eyebrow>
            <h2 id="service-faq-title" className="mt-4 type-h2">
              {c.faq}
            </h2>
            <Accordion type="single" collapsible defaultValue="q0" className="mt-8 grid gap-3">
              {s.faq.map((item, i) => (
                <AccordionItem key={item.q} value={`q${i}`} className="rounded-xl border bg-card px-5 last:border-b">
                  <AccordionTrigger className="min-h-tap py-5 text-18 font-semibold hover:no-underline">{item.q}</AccordionTrigger>
                  <AccordionContent className="pb-5 text-16 text-muted-foreground">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          <nav aria-labelledby="others-title">
            <h2 id="others-title" className="type-h4">
              {c.others}
            </h2>
            <ul className="mt-6 grid gap-3">
              {serviceKeys
                .filter((k) => k !== key)
                .map((k) => {
                  const I = navIcons[k]
                  return (
                    <li key={k}>
                      <Link
                        href={href(locale, k)}
                        className="group flex items-center gap-4 rounded-xl border bg-card p-4 hover:border-foreground/20"
                      >
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-surface">
                          <I aria-hidden className="size-5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-semibold">{t.nav.serviceItems[k].title}</span>
                          <span className="block text-14 text-muted-foreground">{t.nav.serviceItems[k].desc}</span>
                        </span>
                        <ArrowRight aria-hidden className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </li>
                  )
                })}
            </ul>
          </nav>
        </Container>
      </Section>

      <FinalCta t={t.home.finalCta} locale={locale} />
    </>
  )
}
