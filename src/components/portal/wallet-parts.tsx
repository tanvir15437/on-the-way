"use client"

import { useId, useMemo, useState } from "react"
import { ArrowDownLeft, ArrowUpRight, CircleAlert, CircleCheck, Hourglass, Landmark, Plus, Search, Smartphone } from "lucide-react"
import { toast } from "sonner"
import { PillButton } from "@/components/site/kit"
import { StatusBadge, type Tone } from "@/components/shared/status-badge"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"
import { formatTaka } from "@/lib/money"
import { cn } from "@/lib/utils"

type W = Dictionary["portal"]["wallet"]

/** "১২৩" → "123", so Bangla keyboards work in the amount field. */
function toAsciiDigits(s: string) {
  return s.replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)))
}

/**
 * Withdraw form: amount (with "All"), payout method as radio cards, a live summary line.
 * Checks the minimum and the balance; the submit only shows a demo toast until the API exists.
 */
export function WithdrawForm({ t, methods, available, locale }: { t: W["withdraw"]; methods: W["methods"]; available: number; locale: Locale }) {
  const [amount, setAmount] = useState("")
  const [method, setMethod] = useState(methods.items[0].key)
  const [error, setError] = useState("")
  const id = useId()
  const taka = Number(toAsciiDigits(amount).replace(/[^\d.]/g, "")) || 0
  const methodName = methods.items.find((m) => m.key === method)?.name ?? ""

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (taka < 100) return setError(t.min)
    if (taka * 100 > available) return setError(t.tooMuch)
    setError("")
    toast.success(t.done)
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-5">
      <div className="grid gap-2">
        <label htmlFor={`${id}-amount`} className="text-14 font-medium text-ink">
          {t.amount}
        </label>
        <div className="flex gap-2">
          <input
            id={`${id}-amount`}
            inputMode="decimal"
            autoComplete="off"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value)
              setError("")
            }}
            aria-invalid={!!error}
            aria-describedby={error ? `${id}-error` : undefined}
            placeholder="0"
            className="h-14 w-0 min-w-0 flex-1 rounded-card border border-line bg-white px-4 font-display text-32 font-semibold text-ink tabular-nums outline-none placeholder:text-body/40 focus-visible:border-ink focus-visible:ring-3 focus-visible:ring-ink/10 aria-invalid:border-danger"
          />
          <button
            type="button"
            onClick={() => {
              setAmount(String(available / 100))
              setError("")
            }}
            className="h-14 shrink-0 rounded-card border border-line px-5 text-16 font-medium text-ink transition-colors hover:bg-paper"
          >
            {t.all}
          </button>
        </div>
        {error && (
          <p id={`${id}-error`} className="flex items-center gap-1.5 text-14 font-medium text-danger">
            <CircleAlert aria-hidden className="size-4 shrink-0" /> {error}
          </p>
        )}
      </div>

      <fieldset className="grid gap-2">
        <legend className="mb-2 text-14 font-medium text-ink">{t.method}</legend>
        {methods.items.map((m, i) => {
          const Icon = m.key === "bank" ? Landmark : Smartphone
          return (
            <label
              key={m.key}
              className="flex cursor-pointer items-center gap-3 rounded-card border border-line p-3 transition-colors hover:bg-paper has-checked:border-ink has-checked:bg-paper has-focus-visible:ring-3 has-focus-visible:ring-ink/10"
            >
              <input type="radio" name={`${id}-method`} value={m.key} checked={method === m.key} onChange={() => setMethod(m.key)} className="sr-only" />
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-ink ring-1 ring-line">
                <Icon aria-hidden className="size-4.5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2 text-16 font-semibold text-ink">
                  {m.name}
                  {i === 0 && <span className="rounded-full bg-ink px-2 py-0.5 text-12 font-medium text-white">{methods.default}</span>}
                </span>
                <span className="block text-14 text-body tabular-nums">{m.number}</span>
              </span>
              <span aria-hidden className={cn("grid size-5 shrink-0 place-items-center rounded-full border-2 border-line", method === m.key && "border-ink")}>
                <span className={cn("size-2.5 rounded-full", method === m.key ? "bg-ink" : "bg-transparent")} />
              </span>
            </label>
          )
        })}
        <button
          type="button"
          onClick={() => toast(t.done)}
          className="mt-1 inline-flex min-h-11 w-fit items-center gap-2 rounded-full px-2 text-14 font-semibold text-ink underline-offset-4 hover:underline"
        >
          <Plus aria-hidden className="size-4" /> {methods.add}
        </button>
      </fieldset>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
        <p aria-live="polite" className="min-w-0 text-14 text-body">
          {taka > 0 && t.summary.replace("{amount}", formatTaka(Math.round(taka * 100), locale)).replace("{method}", methodName)}
        </p>
        <PillButton type="submit">{t.submit}</PillButton>
      </div>
    </form>
  )
}

const txStatus: Record<string, { tone: Tone; icon: typeof CircleCheck }> = {
  completed: { tone: "success", icon: CircleCheck },
  pending: { tone: "warning", icon: Hourglass },
  failed: { tone: "danger", icon: CircleAlert },
}

function KindIcon({ kind }: { kind: string }) {
  return (
    <span className={cn("grid size-10 shrink-0 place-items-center rounded-full", kind === "in" ? "bg-success-soft text-success" : "bg-paper text-ink")}>
      {kind === "in" ? <ArrowDownLeft aria-hidden className="size-4.5" /> : <ArrowUpRight aria-hidden className="size-4.5" />}
    </span>
  )
}

/** Transactions: in / out filter and search, a table from 1024px and stacked rows below. */
export function Transactions({ t, locale }: { t: W["activity"]; locale: Locale }) {
  const [filter, setFilter] = useState<"all" | "in" | "out">("all")
  const [query, setQuery] = useState("")
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return t.rows.filter((r) => (filter === "all" || r.kind === filter) && (!q || [r.title, r.sub, r.method].some((v) => v.toLowerCase().includes(q))))
  }, [t.rows, filter, query])

  const amount = (r: (typeof rows)[number]) => (
    <span className={cn("font-semibold whitespace-nowrap tabular-nums", r.status === "failed" ? "text-body line-through" : r.kind === "in" ? "text-success" : "text-ink")}>
      {r.kind === "in" ? "+" : "−"}
      {formatTaka(r.amount, locale)}
    </span>
  )
  const badge = (r: (typeof rows)[number]) => {
    const s = txStatus[r.status]
    return <StatusBadge tone={s.tone} icon={s.icon} label={t.status[r.status as keyof W["activity"]["status"]]} />
  }
  return (
    <div className="min-w-0">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label={t.title} className="inline-flex w-fit gap-1 rounded-full bg-paper p-1">
          {(["all", "in", "out"] as const).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
              className={cn(
                "h-9 rounded-full px-4 text-14 font-medium whitespace-nowrap transition-colors",
                filter === key ? "bg-white text-ink shadow-[0_1px_2px_rgb(0_0_0/0.08)]" : "text-body hover:text-ink",
              )}
            >
              {t.filters[key]}
            </button>
          ))}
        </div>
        <label className="relative block sm:w-72">
          <span className="sr-only">{t.search}</span>
          <Search aria-hidden className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-body" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.search}
            className="h-11 w-full rounded-full border border-line bg-white pr-4 pl-10 text-14 text-ink outline-none placeholder:text-body/70 focus-visible:border-ink focus-visible:ring-3 focus-visible:ring-ink/10"
          />
        </label>
      </div>

      {rows.length === 0 ? (
        <p className="mt-6 rounded-card bg-paper px-6 py-12 text-center text-16 text-body">{t.empty}</p>
      ) : (
        <>
          <table className="mt-5 hidden w-full table-fixed text-left lg:table">
            <colgroup>
              <col className="w-[42%]" />
              <col className="w-[18%]" />
              <col className="w-[11%]" />
              <col className="w-[14%]" />
              <col className="w-[15%]" />
            </colgroup>
            <thead>
              <tr className="border-b border-line text-14 text-body">
                <th scope="col" className="px-3 pb-3 font-medium">{t.columns.details}</th>
                <th scope="col" className="px-3 pb-3 font-medium">{t.columns.date}</th>
                <th scope="col" className="px-3 pb-3 font-medium">{t.columns.method}</th>
                <th scope="col" className="px-3 pb-3 font-medium">{t.columns.status}</th>
                <th scope="col" className="px-3 pb-3 text-right font-medium">{t.columns.amount}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.title + r.at} className="border-b border-line last:border-0 hover:bg-paper/60">
                  <td className="px-3 py-3.5">
                    <div className="flex items-center gap-3">
                      <KindIcon kind={r.kind} />
                      <div className="min-w-0">
                        <p className="truncate text-16 font-medium text-ink">{r.title}</p>
                        <p className="truncate text-14 text-body">{r.sub}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3.5 text-14 text-body">{r.at}</td>
                  <td className="truncate px-3 py-3.5 text-14 text-ink">{r.method}</td>
                  <td className="px-3 py-3.5">{badge(r)}</td>
                  <td className="px-3 py-3.5 text-right text-16">{amount(r)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <ul className="mt-4 grid lg:hidden">
            {rows.map((r) => (
              <li key={r.title + r.at} className="flex gap-3 border-b border-line py-4 last:border-0">
                <KindIcon kind={r.kind} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <p className="min-w-0 text-16 font-medium text-ink">{r.title}</p>
                    <span className="text-16">{amount(r)}</span>
                  </div>
                  <p className="text-14 text-body">{r.sub}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2 text-14 text-body">
                    {badge(r)}
                    <span>
                      {r.at} · {r.method}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
