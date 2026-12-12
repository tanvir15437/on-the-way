import type { Metadata } from "next"
import { CalendarCheck, CircleCheck, CircleX, Hourglass, Info, Loader } from "lucide-react"
import { BookingsTable } from "@/components/portal/bookings-table"
import { StatStrip } from "@/components/portal/stat-strip"
import { getDictionary, getLocale } from "@/i18n/dictionaries"
import { formatNumber } from "@/lib/money"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary()
  return { title: t.portal.bookings.title }
}

const activeStatuses = ["open", "assigned", "funded", "in_progress"]

/** Bookings: counts strip, then the filterable list (structure from the team dashboard's leads page). DEMO rows. */
export default async function BookingsPage() {
  const locale = await getLocale()
  const t = await getDictionary()
  const b = t.portal.bookings
  const rows = b.rows
  const count = (fn: (s: string) => boolean) => formatNumber(rows.filter((r) => fn(r.status)).length, locale)

  return (
    <div className="grid grid-cols-1 gap-6 lg:gap-8">
      <div>
        <h1 className="font-display text-32 leading-[1.1] font-semibold text-ink sm:text-40">{b.title}</h1>
        <p className="mt-2 text-16 text-body">{b.subtitle}</p>
        <p className="mt-1 flex items-center gap-2 text-14 text-body">
          <Info aria-hidden className="size-4 shrink-0" /> {t.portal.demo}
        </p>
      </div>

      <StatStrip
        stats={[
          { label: b.stats.all, value: formatNumber(rows.length, locale), icon: CalendarCheck },
          { label: b.stats.active, value: count((s) => activeStatuses.includes(s)), icon: Loader },
          { label: b.stats.awaiting, value: count((s) => s === "awaiting_confirmation"), icon: Hourglass },
          { label: b.stats.completed, value: count((s) => s === "completed"), icon: CircleCheck },
          { label: b.stats.cancelled, value: count((s) => s === "cancelled"), icon: CircleX },
        ]}
      />

      <BookingsTable t={b} rows={rows} services={t.nav.serviceItems} statusLabels={t.status.task} locale={locale} />
    </div>
  )
}
