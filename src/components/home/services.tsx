"use client"

import { useState } from "react"
import Image from "next/image"
import { BadgeCheck } from "lucide-react"
import { AvatarPhoto } from "@/components/shared/avatar-photo"
import { CheckCircle, HomeHeading, PageContainer, PillLink } from "@/components/site/kit"
import { navIcons, serviceKeys, type ServiceKey } from "@/components/site/nav-icons"
import { href } from "@/config/routes"
import { serviceVisuals } from "@/config/services"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"
import { cn } from "@/lib/utils"

type T = Dictionary["home"]["services"]

/**
 * Expanding service list (reference: Aquora "Our Services"). One row is open at a time:
 * its photo grows, and its points, sample post and link appear. Opens on click, tap or keyboard,
 * not hover: rows change height, so hover would make the list jump under the pointer.
 */
export function Services({ t, locale }: { t: T; locale: Locale }) {
  const [open, setOpen] = useState<ServiceKey>(serviceKeys[0])

  return (
    <section id="services" aria-labelledby="services-title" className="pt-12 pb-16 lg:pt-16 lg:pb-24">
      <PageContainer>
        <HomeHeading id="services-title" kicker={t.eyebrow} title={t.title} subtitle={t.subtitle} />

        <ul className="mt-12 border-t border-line lg:mt-16">
          {serviceKeys.map((key) => {
            const item = t.items[key]
            const Icon = navIcons[key]
            const v = serviceVisuals[key]
            const isOpen = open === key
            const panelId = `service-${key}`
            return (
              <li key={key} className="border-b border-line py-6">
                <div className="grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-8">
                  <div className="flex flex-col">
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpen(key)}
                        className="flex w-full cursor-pointer items-center gap-3 rounded-lg text-left text-24 font-semibold tracking-heading text-ink lg:text-32"
                      >
                        <Icon aria-hidden className={cn("size-6 shrink-0 transition-colors lg:size-7", isOpen ? "text-ink" : "text-body/60")} />
                        {item.title}
                      </button>
                    </h3>
                    <p className="mt-3 text-16 text-body lg:text-18">{item.desc}</p>

                    {/* points + link: grid-rows trick animates the height */}
                    <div
                      id={panelId}
                      inert={!isOpen}
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-500 ease-(--ease-calm)",
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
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

                  <div
                    className={cn(
                      "relative overflow-hidden rounded-card transition-[height] duration-500 ease-(--ease-calm)",
                      isOpen ? "h-72 sm:h-80 lg:h-[26rem]" : "h-24 lg:h-28",
                    )}
                  >
                    <Image src={v.photo} alt="" fill sizes="(min-width: 1024px) 60vw, 95vw" className="object-cover" />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
                    {/* sample post */}
                    <div
                      aria-hidden
                      className={cn(
                        "absolute right-3 bottom-3 left-3 flex items-center gap-3 rounded-card border border-white/40 bg-white/95 p-3 backdrop-blur transition-opacity duration-300 sm:right-auto sm:w-96 sm:max-w-[calc(100%-1.5rem)]",
                        isOpen ? "opacity-100 delay-200" : "opacity-0",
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
                      <span className="shrink-0 rounded-full bg-mint-strong px-2.5 py-1 text-12 font-semibold text-ink">
                        {item.post.tag}
                      </span>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </PageContainer>
    </section>
  )
}
