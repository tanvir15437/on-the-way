import { BadgeCheck, Check, ChevronDown, Fingerprint, ScanFace } from "lucide-react"
import { AvatarPhoto } from "@/components/shared/avatar-photo"
import { ArrowLink } from "@/components/site/button-link"
import { Container, Section, SectionHeading } from "@/components/site/container"
import { href } from "@/config/routes"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"
import { formatNumber } from "@/lib/money"

type T = Dictionary["home"]["how"]

function Field({ label, value, select }: { label: string; value: string; select?: boolean }) {
  return (
    <div className="rounded-md border bg-card px-3 py-2">
      <p className="text-10 text-muted-foreground">{label}</p>
      <p className="flex items-center justify-between text-14 font-medium">
        {value} {select && <ChevronDown className="size-4 text-muted-foreground" />}
      </p>
    </div>
  )
}

function StepMock({ step, m }: { step: number; m: T["mock"] }) {
  if (step === 0)
    return (
      <div className="grid gap-2">
        {[
          [Fingerprint, m.nid],
          [ScanFace, m.face],
        ].map(([Icon, label]) => {
          const I = Icon as typeof Fingerprint
          return (
            <div key={label as string} className="flex items-center gap-3 rounded-md border bg-card px-3 py-2.5 text-14">
              <I className="size-4 text-muted-foreground" />
              <span className="flex-1">{label as string}</span>
              <Check className="size-4 text-success" />
            </div>
          )
        })}
        <div className="flex items-center gap-2 rounded-md bg-primary px-3 py-2.5 text-14 font-medium text-primary-foreground">
          <BadgeCheck className="size-4" /> {m.verified}
        </div>
      </div>
    )
  if (step === 1)
    return (
      <div className="grid gap-2">
        <p className="text-12 font-semibold">{m.newPost}</p>
        <Field label={m.type} value={m.typeValue} select />
        <div className="grid grid-cols-[1fr_auto] gap-2">
          <Field label={m.route} value={m.routeValue} />
          <Field label={m.seats} value={m.seatsValue} />
        </div>
        <div className="rounded-md bg-foreground px-3 py-2 text-center text-14 font-medium text-background">{m.publish}</div>
      </div>
    )
  return (
    <div className="grid gap-2">
      <div className="flex items-center gap-2 border-b pb-2">
        <AvatarPhoto who="man3" size={28} />
        <p className="text-14 font-semibold">{m.chatName}</p>
        <BadgeCheck className="size-4 text-primary" />
      </div>
      <p className="max-w-[85%] rounded-lg rounded-bl-sm border bg-card px-3 py-2 text-12">{m.chat1}</p>
      <p className="ml-auto max-w-[85%] rounded-lg rounded-br-sm bg-primary px-3 py-2 text-12 text-primary-foreground">{m.chat2}</p>
      <div className="flex items-center justify-center gap-1.5 rounded-md border border-success/30 bg-success-soft px-3 py-2 text-14 font-medium text-success">
        <Check className="size-4" /> {m.done}
      </div>
    </div>
  )
}

/** Three step cards, each with a small product mock on top (references: Pointer, Rubeus). */
export function HowItWorks({ t, locale }: { t: T; locale: Locale }) {
  return (
    <Section id="how-it-works" aria-labelledby="how-title">
      <Container>
        <SectionHeading id="how-title" eyebrow={t.eyebrow} title={t.title}>
          <ArrowLink href={href(locale, "howItWorks")} className="mt-4">
            {t.cta}
          </ArrowLink>
        </SectionHeading>

        <ol className="mt-12 grid gap-4 md:grid-cols-3 lg:mt-16 lg:gap-6">
          {t.steps.map((s, i) => (
            <li key={s.title} className="flex flex-col rounded-xl border bg-card p-2">
              <div aria-hidden className="flex min-h-56 flex-col justify-center rounded-lg border bg-surface p-4 sm:p-6">
                <StepMock step={i} m={t.mock} />
              </div>
              <div className="p-4 sm:p-5">
                <p className="text-14 font-semibold text-primary tabular-nums">
                  {formatNumber(0, locale)}
                  {formatNumber(i + 1, locale)}
                </p>
                <h3 className="mt-2 type-h4">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  )
}
