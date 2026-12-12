import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Banknote, Hourglass, Info, ShieldCheck, Wallet } from "lucide-react"
import { Panel, StatStrip } from "@/components/portal/stat-strip"
import { Transactions, WithdrawForm } from "@/components/portal/wallet-parts"
import { TaskStatusBadge, type TaskStatus } from "@/components/shared/status-badge"
import { href } from "@/config/routes"
import { demoWallet } from "@/config/portal-demo"
import { getDictionary, getLocale } from "@/i18n/dictionaries"
import { formatTaka } from "@/lib/money"

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).portal.wallet.title }
}

/** Wallet: balances → withdraw next to money held for bookings → every transaction. DEMO data. */
export default async function WalletPage() {
  const locale = await getLocale()
  const t = await getDictionary()
  const w = t.portal.wallet

  return (
    <div className="grid grid-cols-1 gap-6 lg:gap-8">
      <div>
        <h1 className="font-display text-32 leading-[1.1] font-semibold text-ink sm:text-40">{w.title}</h1>
        <p className="mt-2 text-16 text-body">{w.subtitle}</p>
        <p className="mt-1 flex items-center gap-2 text-14 text-body">
          <Info aria-hidden className="size-4 shrink-0" /> {t.portal.demo}
        </p>
      </div>

      <StatStrip
        className="sm:grid-cols-2"
        stats={[
          { label: w.stats.available, value: formatTaka(demoWallet.available, locale), icon: Wallet },
          { label: w.stats.held, value: formatTaka(demoWallet.held, locale), delta: w.statNotes.held, icon: ShieldCheck },
          { label: w.stats.pending, value: formatTaka(demoWallet.pending, locale), delta: w.statNotes.pending, icon: Hourglass },
          { label: w.stats.withdrawn, value: formatTaka(demoWallet.withdrawn, locale), delta: w.statNotes.withdrawn, icon: Banknote },
        ]}
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        <Panel title={w.withdraw.title} caption={w.withdraw.caption} className="xl:col-span-3">
          <WithdrawForm t={w.withdraw} methods={w.methods} available={demoWallet.available} locale={locale} />
        </Panel>

        <Panel title={w.held.title} caption={w.held.caption} className="xl:col-span-2">
          <ul className="-mx-2 grid">
            {w.held.items.map((item) => (
              <li key={item.title}>
                <Link href={href(locale, "bookings")} className="group grid gap-3 rounded-card px-2 py-4 transition-colors hover:bg-paper">
                  <span className="flex items-start justify-between gap-3">
                    <span className="min-w-0">
                      <span className="block text-16 font-semibold text-ink">{item.title}</span>
                      <span className="block text-14 text-body">
                        {item.who} · {item.note}
                      </span>
                    </span>
                    <span className="font-display text-24 leading-none font-semibold whitespace-nowrap text-ink tabular-nums">{formatTaka(item.amount, locale)}</span>
                  </span>
                  <span className="flex items-center justify-between gap-3">
                    <TaskStatusBadge status={item.status as TaskStatus} label={t.status.task[item.status as TaskStatus]} />
                    <span aria-hidden className="grid size-9 place-items-center rounded-full border border-line text-ink transition-transform group-hover:translate-x-0.5">
                      <ArrowRight className="size-4" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-start gap-2 rounded-card bg-paper px-4 py-3 text-14 text-ink">
            <ShieldCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-success" />
            {t.money.heldNote}
          </p>
        </Panel>
      </div>

      <Panel title={w.activity.title}>
        <Transactions t={w.activity} locale={locale} />
      </Panel>
    </div>
  )
}
