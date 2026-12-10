"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import Image from "next/image"
import { BadgeCheck } from "lucide-react"
import { AvatarPhoto } from "@/components/shared/avatar-photo"
import { CheckCircle, HomeHeading, PageContainer, PillLink } from "@/components/site/kit"
import { navIcons, serviceKeys } from "@/components/site/nav-icons"
import { href } from "@/config/routes"
import { serviceVisuals } from "@/config/services"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"
import { cn } from "@/lib/utils"

type T = Dictionary["home"]["services"]

const desktopQuery = "(min-width: 64rem)"
function subscribeDesktop(onChange: () => void) {
  const mq = window.matchMedia(desktopQuery)
  mq.addEventListener("change", onChange)
  return () => mq.removeEventListener("change", onChange)
}

/**
 * Service list (reference: Aquora "Our Services"), driven by scroll on desktop:
 * the list sticks under the header while the page scrolls through a tall track, and each
 * stretch of scroll opens the next row and shrinks the one above. No click needed.
 * The track has a fixed height, so rows changing size never move the scroll position.
 * Phones and tablets show every row open, one after another.
 */
export function Services({ t, locale }: { t: T; locale: Locale }) {
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const desktop = useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(desktopQuery).matches,
    () => false,
  )
  const n = serviceKeys.length

  // Which row is open = how far the page has scrolled through the track.
  useEffect(() => {
    if (!desktop) return
    let frame = 0
    const update = () => {
      frame = 0
      const el = track.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const room = rect.height - window.innerHeight
      const progress = room > 0 ? Math.min(Math.max(-rect.top / room, 0), 1) : 0
      setActive(Math.min(n - 1, Math.floor(progress * n)))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      cancelAnimationFrame(frame)
    }
  }, [desktop, n])

  // Title buttons (keyboard and mouse) scroll to that row's stretch of the track.
  const goTo = (i: number) => {
    const el = track.current
    if (!el || !desktop) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const room = el.offsetHeight - window.innerHeight
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollTo({ top: top + ((i + 0.5) / n) * room, behavior: smooth ? "smooth" : "auto" })
  }

  return (
    <section id="services" aria-labelledby="services-title" className="pt-12 pb-16 lg:pt-16 lg:pb-12">
      <PageContainer>
        <HomeHeading id="services-title" kicker={t.eyebrow} title={t.title} subtitle={t.subtitle} />
      </PageContainer>

      {/* scroll track: 3 screens tall on desktop */}
      <div ref={track} className="mt-12 lg:mt-14 lg:h-[300vh]">
        <div className="lg:sticky lg:top-20 lg:flex lg:h-[calc(100svh-5rem)] lg:flex-col lg:py-6">
          <PageContainer className="lg:flex lg:min-h-0 lg:flex-1 lg:flex-col">
            <ul className="border-t border-line lg:flex lg:min-h-0 lg:flex-1 lg:flex-col">
              {serviceKeys.map((key, i) => {
                const item = t.items[key]
                const Icon = navIcons[key]
                const v = serviceVisuals[key]
                const isOpen = !desktop || active === i
                const panelId = `service-${key}`
                return (
                  <li
                    key={key}
                    className={cn(
                      "border-b border-line py-6 lg:flex lg:min-h-0 lg:flex-col lg:overflow-hidden lg:py-3 lg:transition-[flex-grow] lg:duration-700 lg:ease-(--ease-calm)",
                      isOpen ? "lg:grow" : "lg:grow-0",
                    )}
                  >
                    <div className="grid gap-5 lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-8">
                      <div className="flex flex-col">
                        <h3>
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            onClick={() => goTo(i)}
                            className="flex w-full items-center gap-3 rounded-lg text-left text-24 font-semibold tracking-heading text-ink lg:cursor-pointer lg:text-32"
                          >
                            <Icon
                              aria-hidden
                              className={cn("size-6 shrink-0 transition-colors lg:size-7", isOpen ? "text-ink" : "text-body/50")}
                            />
                            <span className={cn("transition-colors", !isOpen && "text-body/70")}>{item.title}</span>
                          </button>
                        </h3>

                        {/* description, points, link: grid-rows trick animates the height */}
                        <div
                          id={panelId}
                          inert={!isOpen}
                          className={cn(
                            "grid transition-[grid-template-rows,opacity] duration-700 ease-(--ease-calm)",
                            isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                          )}
                        >
                          <div className="overflow-hidden">
                            <p className="mt-3 text-16 text-body lg:text-18">{item.desc}</p>
                            <ul className="mt-5 grid gap-3">
                              {item.points.map((p) => (
                                <li key={p} className="flex items-center gap-3 text-16 text-ink">
                                  <CheckCircle /> {p}
                                </li>
                              ))}
                            </ul>
                            <PillLink href={href(locale, key)} className="mt-7 mb-1">
                              {item.cta}
                            </PillLink>
                          </div>
                        </div>
                      </div>

                      {/* photo: fixed height on phones; on desktop it fills the row, so it grows with it */}
                      <div className="relative h-64 overflow-hidden rounded-card sm:h-80 lg:h-auto lg:min-h-12">
                        <Image src={v.photo} alt="" fill sizes="(min-width: 1024px) 60vw, 95vw" className="object-cover" />
                        {/* sample post */}
                        <div
                          aria-hidden
                          className={cn(
                            "absolute right-3 bottom-3 left-3 flex items-center gap-3 rounded-card bg-white p-3 shadow-lg shadow-black/10 transition-opacity duration-300 sm:right-auto sm:w-96 sm:max-w-[calc(100%-1.5rem)]",
                            isOpen ? "opacity-100 delay-300" : "opacity-0",
                          )}
                        >
                          <AvatarPhoto who={v.who} size={40} />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-14 font-semibold text-ink">{item.post.title}</p>
                            <p className="flex min-w-0 items-center gap-1 text-12 text-body">
                              <BadgeCheck className="size-3.5 shrink-0 text-ink" />
                              <span className="truncate">
                                {item.post.name} · {item.post.meta}
                              </span>
                            </p>
                          </div>
                          <span className="shrink-0 rounded-full bg-paper px-2.5 py-1 text-12 font-medium text-ink">{item.post.tag}</span>
                        </div>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          </PageContainer>
        </div>
      </div>
    </section>
  )
}
