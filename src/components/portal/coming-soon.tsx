import { Hammer } from "lucide-react"
import { GhostPillLink, PillLink } from "@/components/site/kit"
import { href } from "@/config/routes"
import { getDictionary, getLocale } from "@/i18n/dictionaries"

type ItemKey = "messages" | "myPosts" | "wallet" | "earnings" | "verification" | "profile" | "settings"

/** Placeholder for portal sections not built yet, so every sidebar link lands somewhere honest. */
export async function ComingSoon({ item }: { item: ItemKey }) {
  const locale = await getLocale()
  const t = await getDictionary()
  const s = t.portal.soon

  return (
    <div className="grid gap-6">
      <h1 className="font-display text-32 leading-[1.1] font-semibold text-ink sm:text-40">{t.portal.nav.items[item]}</h1>
      <div className="grid place-items-center gap-4 rounded-tile bg-paper px-6 py-16 text-center sm:py-24">
        <span className="grid size-14 place-items-center rounded-full bg-white text-ink ring-1 ring-black/[0.05]">
          <Hammer aria-hidden className="size-6" strokeWidth={1.8} />
        </span>
        <h2 className="font-sans text-24 font-semibold tracking-heading text-ink">{s.title}</h2>
        <p className="max-w-md text-16 text-body">{s.desc}</p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <PillLink href={href(locale, "dashboard")}>{s.dashboard}</PillLink>
          <GhostPillLink href={href(locale, "bookings")}>{s.bookings}</GhostPillLink>
        </div>
      </div>
    </div>
  )
}
