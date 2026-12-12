import type { Metadata } from "next"
import { Info } from "lucide-react"
import { MessagesView } from "@/components/portal/messages-view"
import { href } from "@/config/routes"
import { getDictionary, getLocale } from "@/i18n/dictionaries"

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).portal.messages.title }
}

/** Inbox: conversation list + open chat. DEMO conversations from the dictionary. */
export default async function MessagesPage() {
  const locale = await getLocale()
  const t = await getDictionary()
  const m = t.portal.messages

  return (
    <div className="grid grid-cols-1 gap-6">
      <div>
        <h1 className="font-display text-32 leading-[1.1] font-semibold text-ink sm:text-40">{m.title}</h1>
        <p className="mt-2 hidden max-w-2xl text-16 text-body sm:block">{m.subtitle}</p>
        <p className="mt-1 flex items-center gap-2 text-14 text-body">
          <Info aria-hidden className="size-4 shrink-0" /> {t.portal.demo}
        </p>
      </div>
      <MessagesView t={m} services={t.nav.serviceItems} statusLabels={t.status.task} bookingsHref={href(locale, "bookings")} locale={locale} />
    </div>
  )
}
