"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { CalendarDays, CircleCheck, Clock, Eye, MapPin, Pencil, PencilLine, Radio, Search, Share2, Star, Trash2, UserCheck, X } from "lucide-react"
import { toast } from "sonner"
import { AvatarPhoto, type DummyPerson } from "@/components/shared/avatar-photo"
import { StatusBadge, type Tone } from "@/components/shared/status-badge"
import { navIcons, type ServiceKey } from "@/components/site/nav-icons"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"
import { formatNumber, formatTaka } from "@/lib/money"
import { cn } from "@/lib/utils"

type P = Dictionary["portal"]["myPosts"]
type Post = P["posts"][number]
type Tab = "live" | "draft" | "closed"

// DUMMY faces for people who sent offers, by position.
const people: DummyPerson[] = ["man1", "woman1", "man2", "woman2", "man3"]

const postStatus: Record<string, { tone: Tone; icon: typeof Radio; tab: Tab }> = {
  live: { tone: "primary", icon: Radio, tab: "live" },
  picked: { tone: "info", icon: UserCheck, tab: "live" },
  draft: { tone: "neutral", icon: PencilLine, tab: "draft" },
  done: { tone: "success", icon: CircleCheck, tab: "closed" },
  expired: { tone: "neutral", icon: Clock, tab: "closed" },
}

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-ink transition-colors hover:bg-paper"
    >
      {children}
    </button>
  )
}

/**
 * The member's own posts as cards, split into Live / Drafts / Closed, with search. "See offers" opens a side
 * sheet with everyone who replied. Every action is a demo toast until the API exists.
 */
export function MyPostsView({
  t,
  services,
  messagesHref,
  newPostHref,
  locale,
}: {
  t: P
  services: Dictionary["nav"]["serviceItems"]
  messagesHref: string
  newPostHref: string
  locale: Locale
}) {
  const [tab, setTab] = useState<Tab>("live")
  const [query, setQuery] = useState("")
  const [offersFor, setOffersFor] = useState<Post | null>(null)

  const counts = useMemo(() => {
    const c: Record<Tab, number> = { live: 0, draft: 0, closed: 0 }
    t.posts.forEach((p) => c[postStatus[p.status].tab]++)
    return c
  }, [t.posts])
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    return t.posts.filter((p) => postStatus[p.status].tab === tab && (!q || [p.title, p.where].some((v) => v.toLowerCase().includes(q))))
  }, [t.posts, tab, query])

  const demo = () => toast(t.demoAction)
  const price = (p: Post | Post["offers"][number], unit?: string) => (
    <>
      {formatTaka(p.price * 100, locale)}
      {unit && <span className="ml-1 font-sans text-14 font-normal text-body">/ {unit}</span>}
    </>
  )

  return (
    <div className="grid min-w-0 gap-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label={t.title} className="inline-flex w-fit gap-1 rounded-full bg-paper p-1">
          {(["live", "draft", "closed"] as const).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={tab === key}
              onClick={() => setTab(key)}
              className={cn(
                "inline-flex h-10 items-center gap-2 rounded-full px-4 text-14 font-medium whitespace-nowrap transition-colors",
                tab === key ? "bg-white text-ink shadow-[0_1px_2px_rgb(0_0_0/0.08)]" : "text-body hover:text-ink",
              )}
            >
              {t.tabs[key]}
              <span className="text-body tabular-nums">{formatNumber(counts[key], locale)}</span>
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

      {shown.length === 0 ? (
        <div className="grid place-items-center gap-4 rounded-tile bg-paper px-6 py-16 text-center">
          <p className="text-16 text-body">{t.empty[tab]}</p>
          <Link href={newPostHref} className="inline-flex h-11 items-center rounded-full bg-ink px-5 text-16 font-medium text-white">
            {t.newPost}
          </Link>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {shown.map((p) => {
            const s = postStatus[p.status]
            const Icon = navIcons[p.service as ServiceKey]
            const offerCount = p.offers.length
            return (
              <li key={p.title} className="flex min-w-0 flex-col gap-4 rounded-tile border border-line p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex min-w-0 items-center gap-2 text-14 font-medium text-body">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-paper text-ink">
                      <Icon aria-hidden className="size-4" />
                    </span>
                    <span className="truncate">{services[p.service as ServiceKey].title}</span>
                  </span>
                  <StatusBadge tone={s.tone} icon={s.icon} label={t.status[p.status as keyof P["status"]]} className="shrink-0" />
                </div>

                <div>
                  <h3 className="font-sans text-18 leading-snug font-semibold text-ink">{p.title}</h3>
                  <p className="mt-2 flex items-center gap-2 text-14 text-ink">
                    <MapPin aria-hidden className="size-4 shrink-0 text-body" /> {p.where}
                  </p>
                  <p className="mt-1 flex items-center gap-2 text-14 text-ink">
                    <CalendarDays aria-hidden className="size-4 shrink-0 text-body" /> {p.when}
                  </p>
                </div>

                <p className="font-display text-32 leading-none font-semibold text-ink tabular-nums">{price(p, p.unit)}</p>

                {/* who replied */}
                <div className="flex min-h-11 items-center gap-3 rounded-card bg-paper px-3 py-2">
                  {p.picked ? (
                    <>
                      <AvatarPhoto who="man1" size={32} />
                      <span className="text-14 font-medium text-ink">
                        {(p.status === "done" ? t.doneBy : t.pickedBy).replace("{name}", p.picked)}
                      </span>
                    </>
                  ) : offerCount > 0 ? (
                    <>
                      <span className="flex -space-x-2">
                        {p.offers.slice(0, 3).map((o, i) => (
                          <AvatarPhoto key={o.name} who={people[i % people.length]} size={32} className="ring-2 ring-paper" />
                        ))}
                      </span>
                      <span className="text-14 font-semibold text-ink">
                        {offerCount === 1 ? t.oneOffer : t.offers.replace("{n}", formatNumber(offerCount, locale))}
                      </span>
                    </>
                  ) : (
                    <span className="text-14 text-body">{t.noOffers}</span>
                  )}
                </div>

                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-14 text-body">
                  {p.views > 0 && (
                    <span className="inline-flex items-center gap-1.5">
                      <Eye aria-hidden className="size-4" /> {t.views.replace("{n}", formatNumber(p.views, locale))}
                    </span>
                  )}
                  <span>{p.posted}</span>
                </p>

                <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-line pt-4">
                  {p.status === "live" && offerCount > 0 && (
                    <button type="button" onClick={() => setOffersFor(p)} className="inline-flex h-10 items-center rounded-full bg-ink px-4 text-14 font-medium text-white transition-opacity hover:opacity-90">
                      {t.actions.offers}
                    </button>
                  )}
                  {p.status === "picked" && (
                    <Link href={messagesHref} className="inline-flex h-10 items-center rounded-full bg-ink px-4 text-14 font-medium text-white transition-opacity hover:opacity-90">
                      {t.actions.chat}
                    </Link>
                  )}
                  {p.status === "draft" && (
                    <button type="button" onClick={demo} className="inline-flex h-10 items-center rounded-full bg-ink px-4 text-14 font-medium text-white transition-opacity hover:opacity-90">
                      {t.actions.publish}
                    </button>
                  )}
                  {s.tab === "closed" && (
                    <Link href={newPostHref} className="inline-flex h-10 items-center rounded-full bg-ink px-4 text-14 font-medium text-white transition-opacity hover:opacity-90">
                      {t.actions.again}
                    </Link>
                  )}
                  <span className="ml-auto flex gap-2">
                    {s.tab !== "closed" && (
                      <IconButton label={t.actions.edit} onClick={demo}>
                        <Pencil aria-hidden className="size-4" />
                      </IconButton>
                    )}
                    {s.tab === "live" && (
                      <IconButton label={t.actions.share} onClick={demo}>
                        <Share2 aria-hidden className="size-4" />
                      </IconButton>
                    )}
                    {p.status === "live" && (
                      <IconButton label={t.actions.close} onClick={demo}>
                        <X aria-hidden className="size-4" />
                      </IconButton>
                    )}
                    {p.status === "draft" && (
                      <IconButton label={t.actions.delete} onClick={demo}>
                        <Trash2 aria-hidden className="size-4" />
                      </IconButton>
                    )}
                  </span>
                </div>
              </li>
            )
          })}
        </ul>
      )}

      <Sheet open={!!offersFor} onOpenChange={(o) => !o && setOffersFor(null)}>
        <SheetContent side="right" className="w-full gap-0 overflow-y-auto bg-white p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-md">
          {offersFor && (
            <>
              <div className="border-b border-line p-5 pr-14">
                <SheetTitle className="font-sans text-20 font-semibold text-ink">
                  {t.offers.replace("{n}", formatNumber(offersFor.offers.length, locale))} · {offersFor.title}
                </SheetTitle>
                <SheetDescription className="mt-1 text-14 text-body">{t.sheet.caption}</SheetDescription>
              </div>
              <ul className="grid gap-3 p-5">
                {offersFor.offers.map((o, i) => (
                  <li key={o.name} className="grid gap-3 rounded-card border border-line p-4">
                    <div className="flex items-center gap-3">
                      <AvatarPhoto who={people[i % people.length]} size={44} />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-16 font-semibold text-ink">{o.name}</p>
                        <p className="flex items-center gap-1.5 text-14 text-body">
                          <Star aria-hidden className="size-3.5 fill-warning text-warning" />
                          <span className="font-medium text-ink">{formatNumber(o.rating, locale)}</span> · {t.sheet.jobs.replace("{n}", formatNumber(o.jobs, locale))}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-12 text-body">{t.sheet.asks}</p>
                        <p className="font-display text-24 leading-none font-semibold whitespace-nowrap text-ink tabular-nums">{formatTaka(o.price * 100, locale)}</p>
                      </div>
                    </div>
                    <p className="rounded-card bg-paper px-3 py-2.5 text-14 text-ink">{o.note}</p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => toast.success(t.chosen)}
                        className="inline-flex h-10 flex-1 items-center justify-center rounded-full bg-ink px-4 text-14 font-medium text-white transition-opacity hover:opacity-90"
                      >
                        {t.sheet.choose}
                      </button>
                      <Link
                        href={messagesHref}
                        className="inline-flex h-10 flex-1 items-center justify-center rounded-full border border-line px-4 text-14 font-medium text-ink transition-colors hover:bg-paper"
                      >
                        {t.sheet.message}
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
}
