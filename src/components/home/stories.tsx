import { Quote } from "lucide-react"
import { AvatarPhoto, type DummyPerson } from "@/components/shared/avatar-photo"
import { Container, Section, SectionHeading } from "@/components/site/container"
import type { Dictionary } from "@/i18n/dictionaries"

const people: DummyPerson[] = ["woman1", "man3", "man2"]

/**
 * Testimonial cards (references: Neatenn, Rubeus).
 * Brief rule: no fake reviews. Each card says "Example" until real reviews exist.
 */
export function Stories({ t, exampleLabel }: { t: Dictionary["home"]["stories"]; exampleLabel: string }) {
  return (
    <Section aria-labelledby="stories-title">
      <Container>
        <SectionHeading id="stories-title" eyebrow={t.eyebrow} title={t.title} subtitle={t.note} />
        <ul className="mt-12 grid gap-4 md:grid-cols-3 lg:mt-16 lg:gap-6">
          {t.items.map((s, i) => (
            <li key={s.name} className="flex flex-col rounded-xl border bg-card p-6">
              <div className="flex items-center justify-between">
                <Quote aria-hidden className="size-6 text-primary" />
                <span className="rounded-sm border px-1.5 py-0.5 text-10 font-semibold tracking-wide text-muted-foreground uppercase">
                  {exampleLabel}
                </span>
              </div>
              <blockquote className="mt-5 flex-1 text-18 font-medium">“{s.quote}”</blockquote>
              <div className="mt-6 flex items-center gap-3 border-t pt-5">
                <AvatarPhoto who={people[i % people.length]} size={44} />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{s.name}</p>
                  <p className="text-14 text-muted-foreground">{s.role}</p>
                </div>
                <span className="rounded-md bg-primary-soft px-2 py-1 text-12 font-medium text-primary">{s.service}</span>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
