import Image from "next/image"
import { Ban, BadgeCheck, Check, EyeOff, Fingerprint, LifeBuoy, MessageCircle, ScanFace, ShieldCheck, Star } from "lucide-react"
import { AvatarPhoto } from "@/components/shared/avatar-photo"
import { HomeHeading, PageContainer, PillLink } from "@/components/site/kit"
import { href } from "@/config/routes"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"

type T = Dictionary["home"]["trust"]

const icons = [ShieldCheck, MessageCircle, Star, LifeBuoy]

/** One small mock per trust feature, in the same order as `items`. */
function TrustMock({ i, m }: { i: number; m: T["mock"] }) {
  if (i === 0)
    return (
      <div className="rounded-lg border border-line bg-white p-3">
        <div className="flex items-center gap-2">
          <AvatarPhoto who="man1" size={28} />
          <p className="flex items-center gap-1 text-14 font-semibold">
            {m.name} <BadgeCheck className="size-4" />
          </p>
        </div>
        <ul className="mt-2.5 grid gap-1.5 text-12">
          {[
            [Fingerprint, m.nid],
            [ScanFace, m.face],
            [BadgeCheck, m.approved],
          ].map(([Icon, label]) => {
            const I = Icon as typeof Fingerprint
            return (
              <li key={label as string} className="flex items-center gap-2 rounded-md bg-mint px-2 py-1.5">
                <I className="size-3.5 text-body" />
                <span className="flex-1">{label as string}</span>
                <Check className="size-3.5 text-success" />
              </li>
            )
          })}
        </ul>
      </div>
    )
  if (i === 1)
    return (
      <div className="grid gap-2">
        <p className="max-w-[90%] rounded-lg rounded-bl-sm border border-line bg-white px-3 py-2 text-12">{m.chat}</p>
        <p className="flex items-center gap-1.5 self-start rounded-full bg-ink px-2.5 py-1 text-12 text-white">
          <EyeOff className="size-3.5 text-vivid" /> {m.hidden}
        </p>
      </div>
    )
  if (i === 2)
    return (
      <div className="rounded-lg border border-line bg-white p-3">
        <div className="flex gap-0.5">
          {Array.from({ length: 5 }, (_, k) => (
            <Star key={k} className="size-4 fill-ink text-ink" />
          ))}
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-12 font-medium">
          <Check className="size-3.5 text-success" /> {m.rating}
        </p>
      </div>
    )
  return (
    <div className="rounded-lg border border-line bg-white p-3">
      <p className="flex items-center gap-2 text-12 font-semibold">
        <LifeBuoy className="size-4" /> {m.report}
      </p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-mint-strong">
        <div className="h-full w-2/3 rounded-full bg-ink" />
      </div>
      <p className="mt-1.5 text-12 text-body">{m.reportStatus}</p>
    </div>
  )
}

/**
 * Reference: Aquora "Why choose us". Heading, 2×2 feature cards and a dark card with the
 * banned list on the left; a photo on the right that stays in view while the cards scroll.
 */
export function Trust({ t, locale }: { t: T; locale: Locale }) {
  return (
    <section id="trust" aria-labelledby="trust-title" className="py-16 lg:py-24">
      <PageContainer className="grid gap-6 lg:grid-cols-[1.45fr_1fr]">
        <div>
          <HomeHeading id="trust-title" kicker={t.eyebrow} title={t.title} subtitle={t.subtitle} align="start" />

          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {t.items.map((item, i) => {
              const Icon = icons[i]
              return (
                <li key={item.title} className="flex flex-col rounded-card border border-line bg-white p-6">
                  <Icon aria-hidden className="size-7 text-ink" strokeWidth={1.6} />
                  <h3 className="mt-5 text-24 font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 flex-1 text-16 text-body">{item.desc}</p>
                  <div aria-hidden className="mt-5 rounded-lg bg-mint p-3 text-ink">
                    <TrustMock i={i} m={t.mock} />
                  </div>
                </li>
              )
            })}
          </ul>

          <div className="mt-4 rounded-card bg-ink p-6 text-white sm:p-7">
            <p className="flex items-center gap-2 text-24 font-semibold">
              <Ban aria-hidden className="size-6 text-vivid" /> {t.banned.title}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {t.banned.items.map((b) => (
                <li key={b} className="rounded-full border border-ink-line bg-ink-soft px-3.5 py-1.5 text-14 text-ink-muted">
                  {b}
                </li>
              ))}
            </ul>
            <PillLink href={href(locale, "safety")} tone="light" className="mt-7">
              {t.cta}
            </PillLink>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-card sm:aspect-[16/10] lg:sticky lg:top-28 lg:aspect-[4/5] lg:self-start">
          <Image src="/images/dummy/hero-travel.jpg" alt="" fill sizes="(min-width: 1024px) 40vw, 95vw" className="object-cover object-[32%_50%]" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/60 to-transparent" />
          <p
            aria-hidden
            className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-2 text-14 font-semibold text-ink backdrop-blur"
          >
            <BadgeCheck className="size-4" /> {t.mock.approved}
          </p>
        </div>
      </PageContainer>
    </section>
  )
}
