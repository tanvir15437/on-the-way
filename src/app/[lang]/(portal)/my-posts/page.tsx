import type { Metadata } from "next"
import { CircleCheck, Eye, Inbox, Info, Radio } from "lucide-react"
import { MyPostsView } from "@/components/portal/my-posts-view"
import { StatStrip } from "@/components/portal/stat-strip"
import { PillLink } from "@/components/site/kit"
import { href } from "@/config/routes"
import { getDictionary, getLocale } from "@/i18n/dictionaries"
import { formatNumber } from "@/lib/money"

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).portal.myPosts.title }
}

/** The member's own posts: counts, then cards by Live / Drafts / Closed with offers. DEMO posts. */
export default async function MyPostsPage() {
  const locale = await getLocale()
  const t = await getDictionary()
  const p = t.portal.myPosts
  const live = p.posts.filter((x) => x.status === "live" || x.status === "picked")

  return (
    <div className="grid grid-cols-1 gap-6 lg:gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-32 leading-[1.1] font-semibold text-ink sm:text-40">{p.title}</h1>
          <p className="mt-2 max-w-2xl text-16 text-body">{p.subtitle}</p>
          <p className="mt-1 flex items-center gap-2 text-14 text-body">
            <Info aria-hidden className="size-4 shrink-0" /> {t.portal.demo}
          </p>
        </div>
        <PillLink href={href(locale, "newTask")}>{p.newPost}</PillLink>
      </div>

      <StatStrip
        className="sm:grid-cols-2"
        stats={[
          { label: p.stats.live, value: formatNumber(live.length, locale), icon: Radio },
          { label: p.stats.offers, value: formatNumber(live.reduce((n, x) => n + x.offers.length, 0), locale), icon: Inbox },
          { label: p.stats.views, value: formatNumber(live.reduce((n, x) => n + x.views, 0), locale), icon: Eye },
          { label: p.stats.done, value: formatNumber(p.posts.filter((x) => x.status === "done").length, locale), icon: CircleCheck },
        ]}
      />

      <MyPostsView t={p} services={t.nav.serviceItems} messagesHref={href(locale, "messages")} newPostHref={href(locale, "newTask")} locale={locale} />
    </div>
  )
}
