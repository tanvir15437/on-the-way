import Image from "next/image"
import { Bike, Info, Package, Wrench } from "lucide-react"
import { ButtonLink } from "@/components/site/button-link"
import { Container, Eyebrow, Section } from "@/components/site/container"
import { href } from "@/config/routes"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"
import { formatTaka } from "@/lib/money"

type T = Dictionary["home"]["earn"]
const icons = [Package, Bike, Wrench]
// DUMMY chart data (taka per day) for the floating earnings card.
const week = [120, 300, 180, 420, 250, 520, 380]

/** Split: photo with a small earnings card (SaaS element), promise + points on the other side. */
export function Earn({ t, locale }: { t: T; locale: Locale }) {
  const total = week.reduce((a, b) => a + b, 0)
  const max = Math.max(...week)
  return (
    <Section id="earn" aria-labelledby="earn-title" className="bg-surface">
      <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border lg:aspect-[5/6]">
            <Image src="/images/dummy/earn-travel.jpg" alt="" fill sizes="(min-width: 1024px) 45vw, 95vw" className="object-cover" />
          </div>
          <div
            aria-hidden
            className="absolute -bottom-6 left-3 w-60 rounded-xl border bg-card p-4 shadow-xl shadow-black/10 sm:left-auto sm:-right-4 sm:w-64"
          >
            <p className="text-12 text-muted-foreground">{t.badge}</p>
            <p className="mt-1 text-24 font-semibold tabular-nums">{formatTaka(total * 100, locale)}</p>
            <div className="mt-3 flex h-16 items-end gap-1.5">
              {week.map((v, i) => (
                <span
                  key={i}
                  className={i === week.length - 2 ? "flex-1 rounded-sm bg-primary" : "flex-1 rounded-sm bg-primary-soft"}
                  style={{ height: `${(v / max) * 100}%` }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 lg:pt-0">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 id="earn-title" className="mt-4 type-h2 text-balance">
            {t.title}
          </h2>
          <p className="mt-4 type-body-lg text-muted-foreground">{t.subtitle}</p>
          <ul className="mt-8 grid gap-3">
            {t.points.map((p, i) => {
              const Icon = icons[i]
              return (
                <li key={p.title} className="flex gap-4 rounded-xl border bg-card p-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-18 font-semibold">{p.title}</h3>
                    <p className="mt-0.5 text-14 text-muted-foreground">{p.desc}</p>
                  </div>
                </li>
              )
            })}
          </ul>
          <p className="mt-4 flex items-center gap-2 text-14 text-muted-foreground">
            <Info aria-hidden className="size-4 shrink-0" /> {t.note}
          </p>
          <ButtonLink href={href(locale, "register")} className="mt-8">
            {t.cta}
          </ButtonLink>
        </div>
      </Container>
    </Section>
  )
}
