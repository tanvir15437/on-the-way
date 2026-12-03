import { BadgeCheck, ChevronDown, Lock, MessageCircle, Search, SlidersHorizontal } from "lucide-react"
import { AvatarPhoto, type DummyPerson } from "@/components/shared/avatar-photo"
import { ButtonLink } from "@/components/site/button-link"
import { Container, Section, SectionHeading } from "@/components/site/container"
import { navIcons, serviceKeys, type ServiceKey } from "@/components/site/nav-icons"
import { href } from "@/config/routes"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"
import { formatTaka } from "@/lib/money"
import { cn } from "@/lib/utils"

type T = Dictionary["home"]["board"]
type Services = Dictionary["nav"]["serviceItems"]

// DUMMY people for the sample posts, in post order.
const people: DummyPerson[] = ["man1", "man3", "woman1", "man2", "woman2"]

/**
 * Preview of the product (reference: Pointer UI screenshots), framed like an app window.
 * Shows that browsing is a preview: details blur out and messaging needs an account.
 */
export function Board({ t, services, locale }: { t: T; services: Services; locale: Locale }) {
  return (
    <Section id="board" aria-labelledby="board-title" className="bg-surface">
      <Container>
        <SectionHeading id="board-title" eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

        <div className="relative mt-12 overflow-hidden rounded-xl border bg-card shadow-xl shadow-black/5 lg:mt-16">
          {/* window bar */}
          <div aria-hidden className="flex items-center gap-2 border-b bg-surface/60 px-4 py-3">
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
            <span className="ml-3 text-12 font-medium text-muted-foreground">OnTheWay · {t.eyebrow}</span>
            <span className="ml-auto rounded-sm border bg-card px-1.5 py-0.5 text-10 font-semibold tracking-wide text-muted-foreground uppercase">
              {t.sample}
            </span>
          </div>

          {/* toolbar */}
          <div aria-hidden className="flex flex-col gap-3 border-b p-4 lg:flex-row lg:items-center">
            <div className="flex h-10 items-center gap-2 rounded-lg border px-3 text-14 text-muted-foreground lg:w-72">
              <Search className="size-4" /> {t.search}
            </div>
            <div className="flex gap-1.5 overflow-x-auto [scrollbar-width:none]">
              <span className="inline-flex h-9 shrink-0 items-center rounded-md bg-foreground px-3 text-14 font-medium text-background">
                {t.all}
              </span>
              {serviceKeys.map((key) => {
                const Icon = navIcons[key]
                return (
                  <span key={key} className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-md border px-3 text-14">
                    <Icon className="size-4 text-muted-foreground" /> {services[key].title}
                  </span>
                )
              })}
            </div>
            <div className="flex gap-2 lg:ml-auto">
              <span className="inline-flex h-9 items-center gap-1.5 rounded-md border px-3 text-14">
                {t.region} <ChevronDown className="size-4 text-muted-foreground" />
              </span>
              <span className="inline-flex h-9 items-center gap-1.5 rounded-md border px-3 text-14">
                <SlidersHorizontal className="size-4 text-muted-foreground" /> {t.sort}
              </span>
            </div>
          </div>

          {/* posts */}
          <ul aria-hidden className="divide-y">
            {t.posts.map((post, i) => {
              const kind = post.kind as ServiceKey
              const Icon = navIcons[kind]
              return (
                <li
                  key={post.title}
                  className={cn(
                    "grid gap-3 p-4 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-4 lg:px-6",
                    i >= 3 && "blur-[3px] select-none",
                  )}
                >
                  <div className="flex items-center gap-3 sm:w-40">
                    <AvatarPhoto who={people[i % people.length]} size={40} />
                    <div className="min-w-0">
                      <p className="flex items-center gap-1 text-14 font-semibold">
                        {post.name} <BadgeCheck className="size-4 text-primary" />
                      </p>
                      <p className="text-12 text-muted-foreground">{post.time}</p>
                    </div>
                  </div>
                  <div className="min-w-0">
                    <p className="inline-flex items-center gap-1.5 rounded-sm bg-primary-soft px-1.5 py-0.5 text-12 font-medium text-primary">
                      <Icon className="size-3.5" /> {services[kind].title}
                    </p>
                    <p className="mt-1.5 font-semibold">{post.title}</p>
                    <p className="text-14 text-muted-foreground">
                      {post.meta} · {post.tag}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <p className="text-18 font-semibold tabular-nums">{formatTaka(post.price * 100, locale)}</p>
                    <span className="inline-flex h-10 items-center gap-1.5 rounded-lg border px-3 text-14 font-medium text-muted-foreground">
                      <Lock className="size-3.5" /> <MessageCircle className="size-4" /> {t.message}
                    </span>
                  </div>
                </li>
              )
            })}
          </ul>
          <div aria-hidden className="h-28 sm:h-16" />

          {/* lock overlay over the last rows */}
          <div className="absolute inset-x-0 bottom-0 flex h-80 items-end justify-center bg-gradient-to-t from-card via-card/95 to-transparent p-4 sm:h-60">
            <div className="w-full max-w-md rounded-xl border bg-card p-5 text-center shadow-lg shadow-black/5">
              <span className="mx-auto flex size-10 items-center justify-center rounded-lg bg-primary-soft text-primary">
                <Lock aria-hidden className="size-5" />
              </span>
              <p className="mt-3 font-semibold">{t.lockedTitle}</p>
              <p className="mt-1 text-14 text-muted-foreground">{t.lockedDesc}</p>
              <div className="mt-4 flex flex-col justify-center gap-2 sm:flex-row">
                <ButtonLink href={href(locale, "register")} arrow={false}>
                  {t.register}
                </ButtonLink>
                <ButtonLink href={href(locale, "login")} variant="outline" arrow={false}>
                  {t.login}
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
