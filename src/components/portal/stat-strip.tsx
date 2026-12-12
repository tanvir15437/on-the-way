import { ArrowDown, ArrowUp, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

export type Stat = { label: string; value: string; delta?: string; dir?: string; good?: boolean; icon: LucideIcon }

/**
 * KPI row (reference: the team dashboard's top strip). Desktop: one bordered strip with dividers.
 * Smaller screens: separate cards, two or three per row. A trend shows an arrow + text, never colour alone.
 */
export function StatStrip({ stats, trendLabel, className }: { stats: Stat[]; trendLabel?: string; className?: string }) {
  return (
    <ul
      className={cn(
        "grid grid-cols-2 gap-3 sm:grid-cols-3 xl:gap-0 xl:divide-x xl:divide-line xl:rounded-tile xl:border xl:border-line",
        stats.length === 5 ? "xl:grid-cols-5" : "xl:grid-cols-4",
        className,
      )}
    >
      {stats.map((s) => {
        const Icon = s.icon
        const Arrow = s.dir === "up" ? ArrowUp : s.dir === "down" ? ArrowDown : null
        return (
          <li key={s.label} className="min-w-0 rounded-card border border-line p-4 sm:p-5 xl:rounded-none xl:border-0 xl:px-6 xl:py-6">
            <p className="flex items-center gap-3 text-14 font-medium text-body sm:text-16">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-paper text-ink">
                <Icon aria-hidden className="size-4.5" strokeWidth={1.8} />
              </span>
              <span className="min-w-0">{s.label}</span>
            </p>
            <p className="mt-4 font-display text-32 leading-none font-semibold whitespace-nowrap text-ink tabular-nums">{s.value}</p>
            {s.delta && (
              <p className="mt-3 flex flex-wrap items-center gap-x-1.5 text-14 text-body">
                {Arrow && <Arrow aria-hidden className={cn("size-3.5", s.good ? "text-success" : "text-danger")} strokeWidth={2.4} />}
                <span className={cn("font-semibold", Arrow ? (s.good ? "text-success" : "text-danger") : "text-ink")}>{s.delta}</span>
                {Arrow && trendLabel && <span>{trendLabel}</span>}
              </p>
            )}
          </li>
        )
      })}
    </ul>
  )
}

/** White card with a title row, used for every dashboard panel. */
export function Panel({
  title,
  caption,
  action,
  className,
  children,
}: {
  title: string
  caption?: string
  action?: React.ReactNode
  className?: string
  children: React.ReactNode
}) {
  return (
    <section className={cn("flex min-w-0 flex-col rounded-tile border border-line p-5 sm:p-6", className)}>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="font-sans text-20 font-semibold tracking-heading text-ink">{title}</h2>
          {caption && <p className="mt-0.5 text-14 text-body">{caption}</p>}
        </div>
        {action}
      </div>
      <div className="mt-6 flex-1">{children}</div>
    </section>
  )
}
