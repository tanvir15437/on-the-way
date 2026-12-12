import type { Metadata } from "next"
import { BriefcaseBusiness, CalendarDays, Info, Percent, TrendingUp, Wallet } from "lucide-react"
import { AreaChart, StatusBars } from "@/components/portal/charts"
import { Panel, StatStrip } from "@/components/portal/stat-strip"
import { PillLink } from "@/components/site/kit"
import { navIcons, type ServiceKey } from "@/components/site/nav-icons"
import { href } from "@/config/routes"
import { demoEarnings, demoEarningsByService, demoJobsDone, demoWallet } from "@/config/portal-demo"
import { getDictionary, getLocale } from "@/i18n/dictionaries"
import { formatNumber, formatTaka, previewBreakdown } from "@/lib/money"

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).portal.earnings.title }
}

/**
 * Earnings: totals → by month next to by service → recent jobs with the fee taken, next to how a payout is
 * worked out. DEMO numbers (config/portal-demo.ts); fees use the preview helper, the API fixes real ones.
 */
export default async function EarningsPage() {
  const locale = await getLocale()
  const t = await getDictionary()
  const e = t.portal.earnings
  const tk = (poisha: number) => formatTaka(poisha, locale)

  const year = demoEarnings.reduce((a, b) => a + b, 0)
  const month = demoEarnings[demoEarnings.length - 1]
  // what was kept is 93% of the price, so the fee is 7/93 of it
  const fees = Math.round((year * 7) / 93)
  const example = previewBreakdown(50000)

  return (
    <div className="grid grid-cols-1 gap-6 lg:gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-32 leading-[1.1] font-semibold text-ink sm:text-40">{e.title}</h1>
          <p className="mt-2 text-16 text-body">{e.subtitle}</p>
          <p className="mt-1 flex items-center gap-2 text-14 text-body">
            <Info aria-hidden className="size-4 shrink-0" /> {t.portal.demo}
          </p>
        </div>
        <p className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-4 text-16 font-medium text-ink">
          <CalendarDays aria-hidden className="size-4.5" /> {e.period}
        </p>
      </div>

      <StatStrip
        className="sm:grid-cols-2"
        trendLabel={t.portal.trend.vsLastMonth}
        stats={[
          { label: e.stats.year, value: tk(year * 100), icon: Wallet },
          { label: e.stats.month, value: tk(month * 100), delta: e.monthDelta, dir: "up", good: true, icon: TrendingUp },
          { label: e.stats.jobs, value: formatNumber(demoJobsDone, locale), icon: BriefcaseBusiness },
          { label: e.stats.fees, value: tk(fees * 100), icon: Percent },
        ]}
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        <Panel title={e.chart.title} caption={e.chart.caption} className="xl:col-span-3">
          <AreaChart labels={t.portal.dashboard.earnings.months} values={demoEarnings} series={e.chart.series} locale={locale} />
        </Panel>
        <Panel title={e.byService.title} caption={e.byService.caption} className="xl:col-span-2">
          <StatusBars items={demoEarningsByService.map((s) => ({ label: t.nav.serviceItems[s.service].title, value: s.value }))} locale={locale} />
        </Panel>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        <Panel title={e.jobs.title} className="xl:col-span-3">
          <table className="hidden w-full text-left md:table">
            <thead>
              <tr className="border-b border-line text-14 text-body">
                <th scope="col" className="pr-3 pb-3 font-medium">{e.jobs.columns.job}</th>
                <th scope="col" className="px-3 pb-3 font-medium whitespace-nowrap">{e.jobs.columns.date}</th>
                <th scope="col" className="px-3 pb-3 text-right font-medium">{e.jobs.columns.price}</th>
                <th scope="col" className="px-3 pb-3 text-right font-medium">{e.jobs.columns.fee}</th>
                <th scope="col" className="pb-3 pl-3 text-right font-medium">{e.jobs.columns.net}</th>
              </tr>
            </thead>
            <tbody>
              {e.jobs.rows.map((r) => {
                const b = previewBreakdown(r.price * 100)
                const Icon = navIcons[r.service as ServiceKey]
                return (
                  <tr key={r.title} className="border-b border-line last:border-0">
                    <td className="py-3.5 pr-3">
                      <span className="flex items-center gap-3">
                        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-paper text-ink">
                          <Icon aria-hidden className="size-4" />
                        </span>
                        <span className="text-16 font-medium text-ink">{r.title}</span>
                      </span>
                    </td>
                    <td className="px-3 py-3.5 text-14 whitespace-nowrap text-body">{r.at}</td>
                    <td className="px-3 py-3.5 text-right text-14 whitespace-nowrap text-ink tabular-nums">{tk(b.price)}</td>
                    <td className="px-3 py-3.5 text-right text-14 whitespace-nowrap text-body tabular-nums">−{tk(b.workerFee)}</td>
                    <td className="py-3.5 pl-3 text-right text-16 font-semibold whitespace-nowrap text-success tabular-nums">{tk(b.workerGets)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          <ul className="grid md:hidden">
            {e.jobs.rows.map((r) => {
              const b = previewBreakdown(r.price * 100)
              const Icon = navIcons[r.service as ServiceKey]
              return (
                <li key={r.title} className="flex items-center gap-3 border-b border-line py-3.5 last:border-0">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-paper text-ink">
                    <Icon aria-hidden className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-16 font-medium text-ink">{r.title}</span>
                    <span className="block text-14 text-body">
                      {r.at} · {tk(b.price)} − {tk(b.workerFee)}
                    </span>
                  </span>
                  <span className="text-16 font-semibold whitespace-nowrap text-success tabular-nums">{tk(b.workerGets)}</span>
                </li>
              )
            })}
          </ul>
        </Panel>

        <div className="grid content-start gap-6 xl:col-span-2">
          <Panel title={e.fee.title} caption={e.fee.caption}>
            <dl className="grid gap-3 text-16">
              <div className="flex justify-between gap-4">
                <dt className="text-body">{e.fee.price}</dt>
                <dd className="text-ink tabular-nums">{tk(example.price)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-body">{e.fee.fee}</dt>
                <dd className="text-ink tabular-nums">−{tk(example.workerFee)}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-t border-line pt-3">
                <dt className="font-semibold text-ink">{e.fee.you}</dt>
                <dd className="font-display text-32 leading-none font-semibold text-ink tabular-nums">{tk(example.workerGets)}</dd>
              </div>
            </dl>
            <p className="mt-4 rounded-card bg-paper px-4 py-3 text-14 text-ink">{e.fee.note}</p>
          </Panel>

          <section className="flex flex-wrap items-center justify-between gap-4 rounded-tile bg-ink p-5 text-white sm:p-6">
            <div>
              <p className="text-14 text-white/70">{e.ready.label}</p>
              <p className="mt-1 font-display text-40 leading-none font-semibold tabular-nums">{tk(demoWallet.available)}</p>
            </div>
            <PillLink href={href(locale, "wallet")} tone="light">
              {e.ready.action}
            </PillLink>
          </section>
        </div>
      </div>
    </div>
  )
}
