import { BadgeCheck } from "lucide-react"
import { AvatarPhoto, type DummyPerson } from "@/components/shared/avatar-photo"
import { SearchBar } from "@/components/home/hero"
import { HeroStage } from "@/components/home/hero-stage"
import { ButtonLink } from "@/components/site/button-link"
import { Container } from "@/components/site/container"
import { href } from "@/config/routes"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"

type T = Dictionary["home"]["hero"]
type Services = Dictionary["nav"]["serviceItems"]

const proofPeople: DummyPerson[] = ["woman1", "man1", "man3", "woman2", "man2"]

/**
 * Trial hero: full-bleed video background (a parcel handed over, a bike ride, a job done at home),
 * title on top, search bar overlapping the bottom edge. The previous split hero is still in hero.tsx.
 */
export function HeroCinematic({ t, services, locale }: { t: T; services: Services; locale: Locale }) {
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative -mt-14 lg:-mt-18">
      <HeroStage labels={{ pause: t.pause, play: t.play }}>
        <Container className="flex min-h-[min(100svh,900px)] flex-col justify-center pt-28 pb-64 md:pt-32 lg:pb-48">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-md border border-deep-border bg-deep-foreground/10 px-2.5 py-1 text-12 font-medium backdrop-blur-sm">
              <BadgeCheck aria-hidden className="size-4 text-deep-accent" />
              {t.badge}
            </p>
            <h1 id="hero-title" className="mt-5 type-display text-balance text-white">
              {t.title}
            </h1>
            <p className="mt-5 max-w-xl type-body-lg text-deep-foreground/85">{t.subtitle}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={href(locale, "register")}>{t.ctaPrimary}</ButtonLink>
              <ButtonLink
                href={href(locale, "howItWorks")}
                variant="outline-dark"
                arrow={false}
                className="bg-deep-foreground/5 backdrop-blur-sm"
              >
                {t.ctaSecondary}
              </ButtonLink>
            </div>
            <div className="mt-8 flex items-center gap-3">
              <div className="flex -space-x-2">
                {proofPeople.map((p) => (
                  <AvatarPhoto key={p} who={p} size={36} className="border-2 border-neutral-900" />
                ))}
              </div>
              <p className="text-14 text-deep-foreground/85">{t.proof}</p>
            </div>
          </div>
        </Container>
      </HeroStage>

      <Container className="relative z-10 -mt-14 pb-12 lg:pb-16">
        <SearchBar t={t.search} services={services} locale={locale} />
      </Container>
    </section>
  )
}
