import Image from "next/image"
import { AvatarPhoto, dummyPhotos, type DummyPerson } from "@/components/shared/avatar-photo"
import { HomeHeading, PageContainer } from "@/components/site/kit"
import type { Dictionary } from "@/i18n/dictionaries"
import { cn } from "@/lib/utils"

const people: DummyPerson[] = ["woman1", "man3", "man2"]

/**
 * Testimonial masonry (reference: Aquora): three columns of a mint quote card and a tall
 * portrait, the middle column flipped. Portraits show from tablet up.
 * Brief rule: no fake reviews. Each card says "Example" until real reviews exist.
 */
export function Stories({ t, exampleLabel }: { t: Dictionary["home"]["stories"]; exampleLabel: string }) {
  return (
    <section aria-labelledby="stories-title" className="py-16 lg:py-24">
      <PageContainer>
        <HomeHeading id="stories-title" kicker={t.eyebrow} title={t.title} subtitle={t.note} />
        <ul className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-16 lg:gap-6">
          {t.items.map((s, i) => {
            const who = people[i % people.length]
            return (
              <li key={s.name} className={cn("flex gap-5 lg:gap-6", i === 1 ? "flex-col-reverse" : "flex-col")}>
                <figure className="flex flex-col rounded-card bg-mint p-6">
                  <figcaption className="flex items-center gap-3">
                    <AvatarPhoto who={who} size={48} />
                    <div className="min-w-0 flex-1">
                      <p className="text-18 font-semibold text-ink">{s.name}</p>
                      <p className="text-14 text-body">{s.role}</p>
                    </div>
                    <span className="self-start rounded-full border border-line bg-white px-2 py-0.5 text-10 font-semibold tracking-wide text-body uppercase">
                      {exampleLabel}
                    </span>
                  </figcaption>
                  <blockquote className="mt-5 flex-1 text-16 text-ink lg:text-18">“{s.quote}”</blockquote>
                  <span className="mt-5 self-start rounded-full bg-white px-3 py-1 text-12 font-medium text-ink">{s.service}</span>
                </figure>
                <div aria-hidden className="relative hidden aspect-[4/5] overflow-hidden rounded-card md:block">
                  <Image src={dummyPhotos[who]} alt="" fill sizes="(min-width: 768px) 30vw, 0px" className="object-cover" />
                </div>
              </li>
            )
          })}
        </ul>
      </PageContainer>
    </section>
  )
}
