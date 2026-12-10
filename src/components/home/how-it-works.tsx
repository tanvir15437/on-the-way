import { BadgeCheck, Check, ChevronDown, Fingerprint, MessagesSquare, ScanFace, SquarePen, UserRoundCheck } from "lucide-react"
import { AvatarPhoto } from "@/components/shared/avatar-photo"
import { HomeHeading, PageContainer, PillLink } from "@/components/site/kit"
import { href } from "@/config/routes"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"
import { formatNumber } from "@/lib/money"

type T = Dictionary["home"]["how"]

const stepIcons = [UserRoundCheck, SquarePen, MessagesSquare]

function Field({ label, value, select }: { label: string; value: string; select?: boolean }) {
  return (
    <div className="rounded-lg border border-line bg-white px-3 py-2">
      <p className="text-10 text-body">{label}</p>
      <p className="flex items-center justify-between text-14 font-medium">
        {value} {select && <ChevronDown className="size-4 text-body" />}
      </p>
    </div>
  )
}

/** Small product mock per step, on a mint panel inside the dark card. */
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
            <div key={label as string} className="flex items-center gap-3 rounded-lg border border-line bg-white px-3 py-2.5 text-14">
              <I className="size-4 text-body" />
              <span className="flex-1">{label as string}</span>
              <Check className="size-4 text-success" />
            </div>
          )
        })}
        <div className="flex items-center gap-2 rounded-lg bg-ink px-3 py-2.5 text-14 font-medium text-white">
          <BadgeCheck className="size-4 text-vivid" /> {m.verified}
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
        <div className="rounded-full bg-ink px-3 py-2 text-center text-14 font-medium text-white">{m.publish}</div>
      </div>
    )
  return (
    <div className="grid gap-2">
      <div className="flex items-center gap-2 border-b border-line pb-2">
        <AvatarPhoto who="man3" size={28} />
        <p className="text-14 font-semibold">{m.chatName}</p>
        <BadgeCheck className="size-4" />
      </div>
      <p className="max-w-[85%] rounded-lg rounded-bl-sm border border-line bg-white px-3 py-2 text-12">{m.chat1}</p>
      <p className="ml-auto max-w-[85%] rounded-lg rounded-br-sm bg-ink px-3 py-2 text-12 text-white">{m.chat2}</p>
      <div className="flex items-center justify-center gap-1.5 rounded-full bg-mint-strong px-3 py-2 text-14 font-medium">
        <Check className="size-4" /> {m.done}
      </div>
    </div>
  )
}

/**
 * Dark rounded panel (reference: Aquora "How it works"): sticky heading on the left,
 * steps on a green timeline on the right. The line fills as the steps scroll past.
 */
export function HowItWorks({ t, locale }: { t: T; locale: Locale }) {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="rounded-panel bg-ink py-20 text-white lg:py-28">
      <PageContainer className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <HomeHeading id="how-title" kicker={t.eyebrow} title={t.title} align="start" tone="dark" />
          <PillLink href={href(locale, "howItWorks")} tone="light" className="mt-9">
            {t.cta}
          </PillLink>
        </div>

        <ol className="relative grid gap-5 pl-9 sm:pl-12">
          {/* timeline: grey track + green fill */}
          <span aria-hidden className="absolute top-3 bottom-3 left-[7px] w-px bg-ink-line" />
          <span aria-hidden className="absolute top-3 bottom-3 left-[7px] w-px bg-vivid timeline-fill" />
          {t.steps.map((s, i) => {
            const Icon = stepIcons[i]
            return (
              <li key={s.title} className="relative">
                <span aria-hidden className="absolute top-7 -left-9 size-[15px] rounded-full bg-vivid ring-4 ring-ink sm:-left-12" />
                <div className="rounded-card border border-ink-line bg-ink-soft p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <Icon aria-hidden className="size-8 text-vivid" strokeWidth={1.6} />
                    <span className="text-14 font-semibold text-ink-muted tabular-nums">
                      {formatNumber(0, locale)}
                      {formatNumber(i + 1, locale)}
                    </span>
                  </div>
                  <h3 className="mt-6 text-24 font-semibold">{s.title}</h3>
                  <p className="mt-3 text-16 text-ink-muted lg:text-18">{s.desc}</p>
                  <div aria-hidden className="mt-6 rounded-lg bg-mint p-4 text-ink sm:p-5">
                    <StepMock step={i} m={t.mock} />
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </PageContainer>
    </section>
  )
}
