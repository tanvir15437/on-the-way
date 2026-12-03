import Image from "next/image"
import Link from "next/link"
import { ArrowRight, BadgeCheck, Check } from "lucide-react"
import { AvatarPhoto, type DummyPerson } from "@/components/shared/avatar-photo"
import { Container, Section, SectionHeading } from "@/components/site/container"
import { navIcons, serviceKeys, type ServiceKey } from "@/components/site/nav-icons"
import { href } from "@/config/routes"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"

type T = Dictionary["home"]["services"]

// DUMMY photos and people until real ones exist.
const visuals: Record<ServiceKey, { photo: string; who: DummyPerson }> = {
  send: { photo: "/images/dummy/send-documents.jpg", who: "man1" },
  ride: { photo: "/images/dummy/ride-bike.jpg", who: "man3" },
  tasks: { photo: "/images/dummy/local-task.jpg", who: "woman1" },
  flat: { photo: "/images/dummy/flat-visit.jpg", who: "man2" },
}

/** 2×2 service cards: photo with a sample post on it, then title, points and a link. */
export function Services({ t, locale }: { t: T; locale: Locale }) {
  return (
    <Section id="services" aria-labelledby="services-title">
      <Container>
        <SectionHeading id="services-title" eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:gap-6">
          {serviceKeys.map((key) => {
            const item = t.items[key]
            const Icon = navIcons[key]
            const v = visuals[key]
            return (
              <li key={key} className="group relative flex flex-col rounded-xl border bg-card p-2 transition-colors hover:border-primary/40">
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
                  <Image
                    src={v.photo}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 45vw, 95vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  {/* sample post */}
                  <div aria-hidden className="absolute right-3 bottom-3 left-3 flex items-center gap-3 rounded-lg border bg-card/95 p-3 backdrop-blur sm:right-auto sm:w-96 sm:max-w-[calc(100%-1.5rem)]">
                    <AvatarPhoto who={v.who} size={36} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-14 font-semibold">
                        {item.post.title}
                      </p>
                      <p className="flex min-w-0 items-center gap-1 text-12 text-muted-foreground">
                        <BadgeCheck className="size-3.5 shrink-0 text-primary" />
                        <span className="truncate">
                          {item.post.name} · {item.post.meta}
                        </span>
                      </p>
                    </div>
                    <span className="shrink-0 rounded-md bg-primary-soft px-2 py-1 text-10 font-semibold text-primary">
                      {item.post.tag}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-lg border bg-surface text-primary">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <h3 className="type-h4">{item.title}</h3>
                  </div>
                  <p className="mt-3 text-muted-foreground">{item.desc}</p>
                  <ul className="mt-4 grid gap-2">
                    {item.points.map((p) => (
                      <li key={p} className="flex items-center gap-2 text-14">
                        <Check aria-hidden className="size-4 shrink-0 text-primary" /> {p}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={href(locale, key)}
                    className="mt-6 inline-flex min-h-tap items-center gap-1.5 self-start font-semibold text-primary after:absolute after:inset-0 after:rounded-xl"
                  >
                    {item.cta}
                    <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </li>
            )
          })}
        </ul>
      </Container>
    </Section>
  )
}
