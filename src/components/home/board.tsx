import { BadgeCheck, ChevronDown, Lock, MessageCircle, Search, SlidersHorizontal } from "lucide-react"
import { AvatarPhoto, type DummyPerson } from "@/components/shared/avatar-photo"
import { CheckCircle, GhostPillLink, HomeHeading, PageContainer, PillLink } from "@/components/site/kit"
import { navIcons, serviceKeys, type ServiceKey } from "@/components/site/nav-icons"
import { href } from "@/config/routes"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"
import { formatTaka } from "@/lib/money"
import { cn } from "@/lib/utils"

type T = Dictionary["home"]["board"]
type Services = Dictionary["nav"]["serviceItems"]
type Post = T["posts"][number]

// DUMMY people for the sample posts, in post order.
const people: DummyPerson[] = ["man1", "man3", "woman1", "man2", "woman2"]

/** One post as a pricing-style card (reference: Aquora pricing). The middle one is dark. */
function PostCard({ post, who, dark, t, services, locale }: { post: Post; who: DummyPerson; dark: boolean; t: T; services: Services; locale: Locale }) {
  const kind = post.kind as ServiceKey
  const Icon = navIcons[kind]
  return (
    <li
      className={cn(
        "flex flex-col gap-7 rounded-card border p-6",
        dark ? "border-ink bg-ink text-white md:-my-2 md:py-8" : "border-line bg-mint text-ink",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <AvatarPhoto who={who} size={40} />
          <div className="min-w-0">
            <p className="flex items-center gap-1 font-semibold">
              {post.name} <BadgeCheck className={cn("size-4", dark ? "text-vivid" : "text-ink")} />
            </p>
            <p className={cn("text-12", dark ? "text-ink-muted" : "text-body")}>{post.time}</p>
          </div>
        </div>
        <span
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-12 font-medium",
            dark ? "bg-white text-ink" : "border border-line bg-white text-ink",
          )}
        >
          <Icon className="size-3.5" /> {services[kind].title}
        </span>
      </div>

      <div>
        <p className="text-18 leading-snug font-semibold">{post.title}</p>
        <p className="mt-4 text-48 leading-none font-semibold tracking-heading tabular-nums">{formatTaka(post.price * 100, locale)}</p>
      </div>

      <span
        className={cn(
          "inline-flex h-12 items-center justify-center gap-2 rounded-full font-medium",
          dark ? "bg-white text-ink" : "bg-mint-strong text-ink",
        )}
      >
        <Lock className="size-4" /> <MessageCircle className="size-4" /> {t.message}
      </span>

      <ul className="grid gap-3">
        {[post.meta, post.tag].map((line) => (
          <li key={line} className="flex items-center gap-3">
            <CheckCircle tone={dark ? "dark" : "light"} /> {line}
          </li>
        ))}
      </ul>
    </li>
  )
}

/**
 * Preview of the product as pricing-style cards (reference: Aquora pricing): a filter pill on top,
 * three sample posts, then the rest blurred behind a sign-up panel. Browsing is a preview only.
 */
export function Board({ t, services, locale }: { t: T; services: Services; locale: Locale }) {
  const shown = t.posts.slice(0, 3)
  const locked = t.posts.slice(3)

  return (
    <section id="board" aria-labelledby="board-title" className="py-16 lg:py-24">
      <PageContainer>
        <HomeHeading id="board-title" kicker={t.eyebrow} title={t.title} subtitle={t.subtitle} />

        {/* toolbar (sample, not interactive) */}
        <div aria-hidden className="mt-10 flex flex-col items-center gap-3 lg:mt-12">
          <div className="flex max-w-full gap-1 overflow-x-auto rounded-full border border-line bg-mint p-1 [scrollbar-width:none]">
            <span className="inline-flex h-10 shrink-0 items-center rounded-full bg-ink px-4 text-14 font-medium text-white">{t.all}</span>
            {serviceKeys.map((key) => {
              const Icon = navIcons[key]
              return (
                <span key={key} className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full px-4 text-14 font-medium text-ink">
                  <Icon className="size-4" /> {services[key].title}
                </span>
              )
            })}
          </div>
          <div className="flex flex-wrap justify-center gap-2 text-14 text-ink">
            <span className="inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 text-body">
              <Search className="size-4" /> {t.search}
            </span>
            <span className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line px-4">
              {t.region} <ChevronDown className="size-4" />
            </span>
            <span className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line px-4">
              <SlidersHorizontal className="size-4" /> {t.sort}
            </span>
            <span className="inline-flex h-10 items-center rounded-full bg-mint-strong px-4 text-12 font-semibold tracking-wide uppercase">
              {t.sample}
            </span>
          </div>
        </div>

        <ul aria-hidden className="mt-10 grid gap-4 md:grid-cols-3 md:items-center lg:mt-12 lg:gap-5">
          {shown.map((post, i) => (
            <PostCard key={post.title} post={post} who={people[i]} dark={i === 1} t={t} services={services} locale={locale} />
          ))}
        </ul>

        {/* the rest: blurred, behind the sign-up panel */}
        <div className="mt-5 grid grid-cols-1 overflow-hidden rounded-card border border-line bg-mint">
          <ul aria-hidden className="divide-y divide-line self-start px-6 blur-[3px] select-none [grid-area:1/1]">
            {locked.map((post, i) => (
              <li key={post.title} className="flex items-center gap-4 py-5">
                <AvatarPhoto who={people[3 + i]} size={40} />
                <p className="min-w-0 flex-1 truncate font-semibold text-ink">{post.title}</p>
                <p className="hidden font-semibold text-ink tabular-nums sm:block">{formatTaka(post.price * 100, locale)}</p>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-center bg-mint/70 p-4 [grid-area:1/1] md:p-6">
            <div className="flex w-full max-w-3xl flex-col items-center gap-5 rounded-card border border-line bg-white p-5 text-center shadow-lg shadow-black/5 md:flex-row md:text-left">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-vivid">
                <Lock aria-hidden className="size-5" />
              </span>
              <div className="flex-1">
                <p className="font-semibold text-ink">{t.lockedTitle}</p>
                <p className="mt-1 text-14 text-body">{t.lockedDesc}</p>
              </div>
              <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
                <PillLink href={href(locale, "register")}>{t.register}</PillLink>
                <GhostPillLink href={href(locale, "login")}>{t.login}</GhostPillLink>
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  )
}
