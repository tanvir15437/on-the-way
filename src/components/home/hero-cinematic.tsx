import { BadgeCheck, MessageCircle } from "lucide-react"
import { AvatarPhoto, type DummyPerson } from "@/components/shared/avatar-photo"
import { HeroStage } from "@/components/home/hero-stage"
import { ArrowCircle, GhostPillLink, PageContainer, PillLink } from "@/components/site/kit"
import { href } from "@/config/routes"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"

type T = Dictionary["home"]["hero"]

const proofPeople: DummyPerson[] = ["woman1", "man1", "man3", "woman2", "man2"]

/** Glass trip card, bottom right of the hero (reference: Aquora's stat card). A sample, so hidden from screen readers. */
function TripCard({ c }: { c: T["card"] }) {
  return (
    <div aria-hidden className="relative w-full max-w-md">
      {/* reply toast above the card */}
      <div className="absolute -top-7 right-6 flex items-center gap-2 rounded-full border border-white/25 bg-white/15 py-1.5 pr-4 pl-1.5 text-14 backdrop-blur-md">
        <AvatarPhoto who="man3" size={28} />
        <MessageCircle className="size-4 text-vivid" />
        <span className="font-semibold">{c.messageFrom}:</span>
        <span className="max-w-44 truncate text-white/85">{c.message}</span>
      </div>

      <div className="rounded-tile border border-white/25 bg-white/10 p-6 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <AvatarPhoto who="man1" size={44} className="border-2 border-white/40" />
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-1.5 font-semibold">
              {c.name} <BadgeCheck className="size-4 text-vivid" />
              <span className="text-14 font-normal text-white/75">{c.verified}</span>
            </p>
            <p className="text-14 text-white/75">{c.time}</p>
          </div>
        </div>
        <p className="mt-5 text-32 leading-tight font-semibold">{c.route}</p>
        <p className="mt-2 text-white/80">{c.note}</p>
        <div className="mt-6 flex items-center justify-between gap-4">
          <span className="rounded-full border border-white/25 px-3 py-1 text-14">{c.seats}</span>
          <span className="group inline-flex min-h-11 items-center gap-4 rounded-full bg-white py-1 pr-1 pl-5 font-medium text-ink">
            {c.action}
            <ArrowCircle tone="light" />
          </span>
        </div>
      </div>
    </div>
  )
}

/**
 * Hero (reference: Aquora): full-bleed video with rounded bottom corners, big title on the left,
 * proof bottom left, glass trip card bottom right. The search bar now opens the next section.
 */
export function HeroCinematic({ t, locale }: { t: T; locale: Locale }) {
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative -mt-16 lg:-mt-20">
      <HeroStage labels={{ pause: t.pause, play: t.play }} className="rounded-b-panel">
        <PageContainer className="flex min-h-[min(100svh,880px)] flex-col pt-36 pb-10 md:pt-40 lg:pt-44 lg:pb-14">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-14 font-medium backdrop-blur-sm">
              <BadgeCheck aria-hidden className="size-4 text-vivid" />
              {t.badge}
            </p>
            <h1 id="hero-title" className="mt-6 type-hero text-balance text-white">
              {t.title}
            </h1>
            <p className="mt-6 max-w-xl text-18 text-white/85">{t.subtitle}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <PillLink href={href(locale, "register")} tone="light">
                {t.ctaPrimary}
              </PillLink>
              <GhostPillLink href={href(locale, "howItWorks")} tone="dark" className="backdrop-blur-sm">
                {t.ctaSecondary}
              </GhostPillLink>
            </div>
          </div>

          <div className="mt-auto flex flex-col gap-10 pt-14 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex -space-x-2.5">
                {proofPeople.map((p) => (
                  <AvatarPhoto key={p} who={p} size={40} className="border-2 border-white/80" />
                ))}
              </div>
              <p className="mt-3 text-16 font-medium text-white/90">{t.proof}</p>
            </div>
            <div className="hidden md:block">
              <TripCard c={t.card} />
            </div>
          </div>
        </PageContainer>
      </HeroStage>
    </section>
  )
}
