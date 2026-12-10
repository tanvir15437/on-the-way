import Image from "next/image"
import { Bike, Info, Package, Wrench } from "lucide-react"
import { HomeHeading, PageContainer, PillLink } from "@/components/site/kit"
import { href } from "@/config/routes"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"
import { formatTaka } from "@/lib/money"
import { cn } from "@/lib/utils"

type T = Dictionary["home"]["earn"]
const icons = [Package, Bike, Wrench]
// DUMMY chart data (taka per day) for the floating earnings card.
const week = [120, 300, 180, 420, 250, 520, 380]

/**
 * Reference: Aquora "About us". Text and button on the left, photo with a small earnings card
 * on the right, then a divider and the three ways to earn in a row (where Aquora has its stats).
 */
export function Earn({ t, locale }: { t: T; locale: Locale }) {
  const total = week.reduce((a, b) => a + b, 0)
  const max = Math.max(...week)
  return (
    <section id="earn" aria-labelledby="earn-title" className="py-16 lg:py-24">
      <PageContainer>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-24">
          <div>
            <HomeHeading id="earn-title" kicker={t.eyebrow} title={t.title} subtitle={t.subtitle} align="start" />
            <p className="mt-4 flex items-center gap-2 text-14 text-body">
              <Info aria-hidden className="size-4 shrink-0" /> {t.note}
            </p>
            <PillLink href={href(locale, "register")} className="mt-9">
              {t.cta}
            </PillLink>
          </div>

          <div className="relative pb-6 lg:pb-0">
            <div className="relative aspect-[9/8] overflow-hidden rounded-card">
              <Image src="/images/dummy/earn-travel.jpg" alt="" fill sizes="(min-width: 1024px) 45vw, 95vw" className="object-cover" />
            </div>
            <div
              aria-hidden
              className="absolute -bottom-2 left-3 w-60 rounded-card border border-line bg-white p-4 shadow-xl shadow-black/10 sm:left-auto sm:-right-4 sm:w-64 lg:-bottom-6"
            >
              <p className="text-12 text-body">{t.badge}</p>
              <p className="mt-1 text-24 font-semibold text-ink tabular-nums">{formatTaka(total * 100, locale)}</p>
              <div className="mt-3 flex h-16 items-end gap-1.5">
                {week.map((v, i) => (
                  <span
                    key={i}
                    className={cn("flex-1 rounded-sm", i === week.length - 2 ? "bg-vivid" : "bg-mint-strong")}
                    style={{ height: `${(v / max) * 100}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <ul className="mt-16 grid gap-10 border-t border-line pt-12 sm:grid-cols-3 sm:gap-8 lg:mt-20">
          {t.points.map((p, i) => {
            const Icon = icons[i]
            return (
              <li key={p.title} className="text-center">
                <span className="mx-auto grid size-14 place-items-center rounded-full bg-mint text-ink">
                  <Icon aria-hidden className="size-6" strokeWidth={1.6} />
                </span>
                <h3 className="mt-5 text-24 font-semibold text-ink">{p.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-16 text-body">{p.desc}</p>
              </li>
            )
          })}
        </ul>
      </PageContainer>
    </section>
  )
}
