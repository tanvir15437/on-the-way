"use client"

import Image from "next/image"
import { BadgeCheck, Check, ChevronDown, Fingerprint, MessagesSquare, ScanFace, SquarePen, UserRoundCheck } from "lucide-react"
import { AvatarPhoto, dummyPhotos, type DummyPerson } from "@/components/shared/avatar-photo"
import { HomeHeading, PageContainer, PillLink } from "@/components/site/kit"
import { href } from "@/config/routes"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"
import { formatNumber } from "@/lib/money"
import { cn } from "@/lib/utils"
import { useScrollSteps } from "./use-scroll-steps"

type T = Dictionary["home"]["how"]

const stepIcons = [UserRoundCheck, SquarePen, MessagesSquare]
/** Centre photo per step (DUMMY people until real member photos exist). */
const stepPeople: DummyPerson[] = ["woman1", "man1", "woman2"]

function Field({ label, value, select }: { label: string; value: string; select?: boolean }) {
  return (
    <div className="rounded-lg bg-white px-3 py-2">
      <p className="text-10 text-body">{label}</p>
      <p className="flex items-center justify-between text-14 font-medium">
        {value} {select && <ChevronDown className="size-4 text-body" />}
      </p>
    </div>
  )
}

/** Small product mock per step. Sits on a light grey panel. */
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
            <div key={label as string} className="flex items-center gap-3 rounded-lg bg-white px-3 py-2.5 text-14">
              <I className="size-4 text-body" />
              <span className="flex-1">{label as string}</span>
              <Check className="size-4 text-success" />
            </div>
          )
        })}
        <div className="flex items-center gap-2 rounded-lg bg-ink px-3 py-2.5 text-14 font-medium text-white">
          <BadgeCheck className="size-4 text-white" /> {m.verified}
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
      <p className="max-w-[85%] rounded-lg rounded-bl-sm bg-white px-3 py-2 text-12">{m.chat1}</p>
      <p className="ml-auto max-w-[85%] rounded-lg rounded-br-sm bg-ink px-3 py-2 text-12 text-white">{m.chat2}</p>
      <div className="flex items-center justify-center gap-1.5 rounded-full bg-paper-strong px-3 py-2 text-14 font-medium">
        <Check className="size-4" /> {m.done}
      </div>
    </div>
  )
}

function stepNumber(i: number, locale: Locale) {
  return `${formatNumber(0, locale)}${formatNumber(i + 1, locale)}`
}

/**
 * Centre visual: the person for the active step inside two mild dashed rings,
 * with the step's icon on a badge below the photo.
 */
function Orbit({ active }: { active: number }) {
  return (
    <div aria-hidden className="relative aspect-square w-full">
      <div className="absolute inset-0 rounded-full border border-dashed border-ink/15" />
      <div className="absolute inset-[11%] rounded-full border border-dashed border-ink/15" />
      <div className="absolute inset-[22%] overflow-hidden rounded-full bg-paper">
        {stepPeople.map((p, k) => (
          <Image
            key={p}
            src={dummyPhotos[p]}
            alt=""
            fill
            sizes="(min-width: 1024px) 18rem, 1px"
            className={cn(
              "object-cover object-top transition-[opacity,scale] duration-1000 ease-(--ease-calm)",
              active === k ? "scale-100 opacity-100" : "scale-110 opacity-0",
            )}
          />
        ))}
      </div>
      <div className="absolute bottom-[15%] left-1/2 grid size-14 -translate-x-1/2 rounded-full bg-ink text-white ring-6 ring-white">
        {stepIcons.map((Icon, k) => (
          <Icon
            key={k}
            strokeWidth={1.8}
            className={cn(
              "size-6 place-self-center transition-[opacity,scale] duration-500 [grid-area:1/1]",
              active === k ? "scale-100 opacity-100" : "scale-50 opacity-0",
            )}
          />
        ))}
      </div>
    </div>
  )
}

/** Progress stepper: all three steps in order, the line fills as the visitor scrolls. */
function Stepper({ t, active, locale, goTo }: { t: T; active: number; locale: Locale; goTo: (i: number) => void }) {
  const n = t.steps.length
  return (
    <ol className="relative mx-auto grid w-full max-w-3xl grid-cols-3">
      {/* line between the first and last dot: grey track + dark fill */}
      <span aria-hidden className="absolute top-[1.375rem] right-[16.67%] left-[16.67%] h-0.5 rounded-full bg-paper-strong" />
      <span
        aria-hidden
        className="absolute top-[1.375rem] right-[16.67%] left-[16.67%] h-0.5 origin-left rounded-full bg-ink transition-transform duration-700 ease-(--ease-calm)"
        style={{ transform: `scaleX(${active / (n - 1)})` }}
      />
      {t.steps.map((s, i) => {
        const done = i < active
        const current = i === active
        return (
          <li key={s.title} className="relative flex justify-center">
            <button
              type="button"
              onClick={() => goTo(i)}
              aria-current={current ? "step" : undefined}
              className="group flex cursor-pointer flex-col items-center gap-3 rounded-card px-2 text-center"
            >
              <span
                className={cn(
                  "grid size-11 place-items-center rounded-full text-14 font-semibold tabular-nums transition-[background-color,color,box-shadow] duration-500",
                  done && "bg-ink text-white",
                  current && "bg-ink text-white ring-6 ring-paper-strong",
                  !done && !current && "bg-white text-body ring-1 ring-line group-hover:text-ink",
                )}
              >
                {done ? <Check aria-hidden className="size-5" /> : formatNumber(i + 1, locale)}
              </span>
              <span
                className={cn(
                  "text-16 font-medium transition-colors duration-500",
                  current ? "text-ink" : "text-body group-hover:text-ink",
                )}
              >
                {s.title}
              </span>
            </button>
          </li>
        )
      })}
    </ol>
  )
}

/**
 * How it works. Desktop: the stage sticks under the header while the page scrolls through
 * a tall track. A stepper shows all three steps in order and fills as you scroll; below it
 * the active step's text (left), its person (centre) and its app screen (right) change together.
 * Phones and tablets: steps stacked, each with its app screen.
 */
export function HowItWorks({ t, locale, showCta = true }: { t: T; locale: Locale; showCta?: boolean }) {
  const n = t.steps.length
  const { track, active, goTo } = useScrollSteps(n)

  return (
    <section id="how-it-works" aria-labelledby="how-title" className="py-12 lg:pt-16 lg:pb-10">
      <PageContainer className="flex flex-col items-center">
        <HomeHeading id="how-title" kicker={t.eyebrow} title={t.title} />
      </PageContainer>

      {/* phones and tablets: plain stacked steps */}
      <PageContainer className="mt-12 lg:hidden">
        <ol className="grid gap-4 md:grid-cols-3">
          {t.steps.map((s, i) => {
            const Icon = stepIcons[i]
            return (
              <li key={s.title} className="rounded-card bg-paper p-5">
                <span className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-full bg-ink text-white">
                    <Icon aria-hidden className="size-5" strokeWidth={1.8} />
                  </span>
                  <span className="text-14 font-semibold text-body tabular-nums">{stepNumber(i, locale)}</span>
                </span>
                <h3 className="font-sans mt-5 text-24 font-semibold tracking-heading text-ink">{s.title}</h3>
                <p className="mt-2 text-16 text-body">{s.desc}</p>
                <div aria-hidden className="mt-5 rounded-lg bg-white/70 p-3 text-ink">
                  <StepMock step={i} m={t.mock} />
                </div>
              </li>
            )
          })}
        </ol>
        {showCta && (
          <PillLink href={href(locale, "howItWorks")} className="mt-8">
            {t.cta}
          </PillLink>
        )}
      </PageContainer>

      {/* desktop: the stage sticks under the header while the page scrolls through the track's
          spacer (half a screen per step; sticky ignores padding, so it is a real element). Parts are 48px apart; the person shrinks to fit the screen.
          Stepper on top; below it the active step's text, the person and the app screen; the link last. */}
      <div ref={track} className="mt-10 hidden lg:block">
        <div className="sticky top-20 py-6">
          <PageContainer className="flex flex-col">
            <Stepper t={t} active={active} locale={locale} goTo={goTo} />

            <div className="mt-12 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-10 xl:gap-16">
              {/* left: what this step is */}
              <div className="grid">
                {t.steps.map((s, i) => (
                  <div
                    key={s.title}
                    inert={active !== i}
                    className={cn(
                      "self-center transition-[opacity,translate] duration-700 ease-(--ease-calm) [grid-area:1/1]",
                      active === i ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
                    )}
                  >
                    <p className="text-14 font-semibold text-body tabular-nums">
                      {stepNumber(i, locale)} / {stepNumber(n - 1, locale)}
                    </p>
                    <h3 className="mt-3 font-display text-40 leading-[1.05] font-semibold text-ink">{s.title}</h3>
                    <p className="mt-4 max-w-sm text-18 text-body">{s.desc}</p>
                  </div>
                ))}
              </div>

              {/* centre: the person */}
              <div className="w-(--orbit) [--orbit:min(calc(100svh-23rem),30rem)]">
                <Orbit active={active} />
              </div>

              {/* right: what it looks like in the app */}
              <div aria-hidden className="grid justify-items-end">
                {t.steps.map((s, i) => (
                  <div
                    key={s.title}
                    className={cn(
                      "w-full max-w-[19rem] self-center rounded-tile bg-white p-3 shadow-[0_18px_50px_-18px_rgb(0_0_0/0.25)] transition-[opacity,translate] duration-700 ease-(--ease-calm) [grid-area:1/1]",
                      active === i ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
                    )}
                  >
                    <div className="rounded-card bg-paper p-4 text-ink">
                      <StepMock step={i} m={t.mock} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {showCta && (
              <PillLink href={href(locale, "howItWorks")} className="mt-12 self-center">
                {t.cta}
              </PillLink>
            )}
          </PageContainer>
        </div>
        <div aria-hidden className="h-[150svh]" />
      </div>
    </section>
  )
}
