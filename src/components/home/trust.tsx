import { Ban, BadgeCheck, Check, EyeOff, Fingerprint, LifeBuoy, ScanFace, Star } from "lucide-react"
import { AvatarPhoto } from "@/components/shared/avatar-photo"
import { ButtonLink } from "@/components/site/button-link"
import { Container, Eyebrow, Section } from "@/components/site/container"
import { href } from "@/config/routes"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"

type T = Dictionary["home"]["trust"]

/** One mock per trust feature, in the same order as `items`. */
function TrustMock({ i, m }: { i: number; m: T["mock"] }) {
  if (i === 0)
    return (
      <div className="rounded-lg border bg-card p-3 text-foreground">
        <div className="flex items-center gap-2">
          <AvatarPhoto who="man1" size={32} />
          <p className="flex items-center gap-1 text-14 font-semibold">
            {m.name} <BadgeCheck className="size-4 text-primary" />
          </p>
        </div>
        <ul className="mt-3 grid gap-1.5 text-12">
          {[
            [Fingerprint, m.nid],
            [ScanFace, m.face],
            [BadgeCheck, m.approved],
          ].map(([Icon, label]) => {
            const I = Icon as typeof Fingerprint
            return (
              <li key={label as string} className="flex items-center gap-2 rounded-sm bg-surface px-2 py-1.5">
                <I className="size-3.5 text-muted-foreground" />
                <span className="flex-1">{label as string}</span>
                <Check className="size-3.5 text-success" />
              </li>
            )
          })}
        </ul>
      </div>
    )
  if (i === 1)
    return (
      <div className="grid gap-2">
        <p className="max-w-[90%] rounded-lg rounded-bl-sm bg-card px-3 py-2 text-12 text-foreground">{m.chat}</p>
        <p className="flex items-center gap-1.5 self-start rounded-md border border-deep-border px-2 py-1 text-12 text-deep-muted">
          <EyeOff className="size-3.5" /> {m.hidden}
        </p>
      </div>
    )
  if (i === 2)
    return (
      <div className="rounded-lg border bg-card p-3 text-foreground">
        <div className="flex gap-0.5">
          {Array.from({ length: 5 }, (_, k) => (
            <Star key={k} className="size-4 fill-highlight text-highlight" />
          ))}
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-12 font-medium">
          <Check className="size-3.5 text-success" /> {m.rating}
        </p>
      </div>
    )
  return (
    <div className="rounded-lg border bg-card p-3 text-foreground">
      <p className="flex items-center gap-2 text-12 font-semibold">
        <LifeBuoy className="size-4 text-highlight" /> {m.report}
      </p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface">
        <div className="h-full w-2/3 rounded-full bg-primary" />
      </div>
      <p className="mt-1.5 text-12 text-muted-foreground">{m.reportStatus}</p>
    </div>
  )
}

/** Deep band (reference: Rubeus): heading + banned list on the left, 2×2 proof cards on the right. */
export function Trust({ t, locale }: { t: T; locale: Locale }) {
  return (
    <Section id="trust" aria-labelledby="trust-title" className="bg-deep text-deep-foreground">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow tone="dark">{t.eyebrow}</Eyebrow>
          <h2 id="trust-title" className="mt-4 type-h2 text-balance">
            {t.title}
          </h2>
          <p className="mt-4 type-body-lg text-deep-muted">{t.subtitle}</p>
          <ButtonLink href={href(locale, "safety")} variant="outline-dark" className="mt-8">
            {t.cta}
          </ButtonLink>

          <div className="mt-10 rounded-xl border border-deep-border p-5">
            <p className="flex items-center gap-2 font-semibold">
              <Ban aria-hidden className="size-5 text-highlight" /> {t.banned.title}
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {t.banned.items.map((b) => (
                <li key={b} className="rounded-md border border-deep-border px-2.5 py-1 text-14 text-deep-muted">
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {t.items.map((item, i) => (
            <li key={item.title} className="flex flex-col rounded-xl border border-deep-border bg-deep-foreground/[0.03] p-2">
              <div aria-hidden className="flex min-h-44 flex-col justify-center rounded-lg bg-deep-foreground/[0.05] p-5">
                <TrustMock i={i} m={t.mock} />
              </div>
              <div className="p-4">
                <h3 className="text-20 font-semibold">{item.title}</h3>
                <p className="mt-1.5 text-deep-muted">{item.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
