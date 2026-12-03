import { ShieldCheck } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import type { Locale } from "@/i18n/config"
import { formatTaka, type Poisha } from "@/lib/money"
import { cn } from "@/lib/utils"

export type MoneyLine = { label: string; poisha: Poisha }

/**
 * Honest money card: every line visible, total last, safety note under it.
 * Used on pay, cancel, wallet, earnings, withdraw and coin screens.
 */
export function MoneyBreakdown({
  lines,
  total,
  note,
  locale,
  className,
}: {
  lines: MoneyLine[]
  total: MoneyLine
  note?: string
  locale: Locale
  className?: string
}) {
  return (
    <div className={cn("rounded-xl border bg-card p-4", className)}>
      <dl className="space-y-2">
        {lines.map((line) => (
          <div key={line.label} className="flex items-baseline justify-between gap-4">
            <dt className="text-muted-foreground">{line.label}</dt>
            <dd className="tabular-nums">{formatTaka(line.poisha, locale)}</dd>
          </div>
        ))}
      </dl>
      <Separator className="my-3" />
      <div className="flex items-baseline justify-between gap-4">
        <span className="font-semibold">{total.label}</span>
        <span className="text-20 font-bold tabular-nums">{formatTaka(total.poisha, locale)}</span>
      </div>
      {note && (
        <p className="mt-3 flex gap-2 rounded-lg bg-primary-soft p-3 text-14 text-primary">
          <ShieldCheck aria-hidden className="mt-0.5 size-4 shrink-0" />
          <span>{note}</span>
        </p>
      )}
    </div>
  )
}
