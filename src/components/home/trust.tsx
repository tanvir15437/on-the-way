import Image from "next/image"
import {
  ArrowLeftRight,
  Ban,
  BadgeCheck,
  Check,
  EyeOff,
  Fingerprint,
  LifeBuoy,
  MessageCircle,
  ScanFace,
  ShieldCheck,
  Star,
} from "lucide-react"
import { AvatarPhoto, dummyPhotos } from "@/components/shared/avatar-photo"
import { HomeHeading, PageContainer, PillLink } from "@/components/site/kit"
import { href } from "@/config/routes"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"
import { cn } from "@/lib/utils"

type T = Dictionary["home"]["trust"]
type M = T["mock"]

/** White "app window" used by every mock: soft ring + shadow so it lifts off the grey card. */
const panel = "rounded-card bg-white shadow-[0_1px_2px_rgb(0_0_0/0.04),0_12px_32px_-12px_rgb(0_0_0/0.18)] ring-1 ring-black/[0.04]"

/** Bento card: product visual on a dot grid, then icon, title and text. */
function Card({
  icon: Icon,
  title,
  desc,
  visual,
  className,
}: {
  icon: typeof ShieldCheck
  title: string
  desc: string
  visual: React.ReactNode
  className?: string
}) {
  return (
    <li className={cn("flex flex-col overflow-hidden rounded-tile bg-paper", className)}>
      <div aria-hidden className="relative grid min-h-48 flex-1 place-items-center bg-dots p-6 text-ink lg:min-h-0 lg:p-5">
        {visual}
      </div>
      <div className="flex gap-4 p-6 pt-5 lg:px-5 lg:pt-1 lg:pb-5">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-ink ring-1 ring-black/[0.05]">
          <Icon aria-hidden className="size-5" strokeWidth={1.8} />
        </span>
        <div>
          <h3 className="text-20 font-semibold tracking-heading text-ink">{title}</h3>
          <p className="mt-1 text-16 text-body">{desc}</p>
        </div>
      </div>
    </li>
  )
}

const corners = [
  "top-0 left-0 border-t-2 border-l-2",
  "top-0 right-0 border-t-2 border-r-2",
  "bottom-0 left-0 border-b-2 border-l-2",
  "right-0 bottom-0 border-r-2 border-b-2",
]

/** Face photo in a scan frame next to the verification checklist. */
function VerifyVisual({ m }: { m: M }) {
  const checks = [
    [Fingerprint, m.nid],
    [ScanFace, m.face],
    [BadgeCheck, m.approved],
  ] as const
  return (
    <div className="flex w-full max-w-xl items-center justify-center gap-5 sm:gap-8">
      {/* face scan */}
      <div className="relative hidden aspect-[3/4] w-40 shrink-0 lg:w-44 overflow-hidden rounded-card shadow-[0_12px_32px_-12px_rgb(0_0_0/0.3)] sm:block">
        <Image src={dummyPhotos.man1} alt="" fill sizes="13rem" className="object-cover" />
        <span className="absolute inset-3">
          {corners.map((c) => (
            <span key={c} className={cn("absolute size-5 rounded-[3px] border-white", c)} />
          ))}
        </span>
        <span className="absolute inset-x-3 top-1/2 h-0.5 rounded-full bg-white/90 shadow-[0_0_12px_2px_rgb(255_255_255/0.7)] motion-safe:animate-scan" />
      </div>

      {/* checklist */}
      <div className={cn(panel, "w-full max-w-64 p-4 lg:max-w-68")}>
        <div className="flex items-center gap-2.5">
          <AvatarPhoto who="man1" size={36} />
          <div className="min-w-0">
            <p className="flex items-center gap-1 text-14 font-semibold">
              {m.name} <BadgeCheck className="size-4" />
            </p>
            <div className="mt-1 h-1 w-24 overflow-hidden rounded-full bg-paper-strong">
              <div className="h-full w-full rounded-full bg-ink" />
            </div>
          </div>
        </div>
        <ul className="mt-4 grid gap-2">
          {checks.map(([Icon, label]) => (
            <li key={label} className="flex items-center gap-2.5 text-12">
              <span className="grid size-7 place-items-center rounded-full bg-paper">
                <Icon className="size-3.5 text-body" />
              </span>
              <span className="flex-1 font-medium">{label}</span>
              <span className="grid size-5 place-items-center rounded-full bg-success-soft">
                <Check className="size-3 text-success" />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function ChatVisual({ m }: { m: M }) {
  return (
    <div className={cn(panel, "w-full max-w-72 p-3")}>
      <div className="flex items-center gap-2 border-b border-line pb-2.5">
        <AvatarPhoto who="man3" size={28} />
        <p className="flex-1 text-14 font-semibold">{m.name}</p>
        <span className="flex items-center gap-1 text-12 text-body tabular-nums">
          <EyeOff className="size-3.5" /> ••• ••••
        </span>
      </div>
      <p className="mt-3 max-w-[85%] rounded-lg rounded-bl-sm bg-paper px-3 py-2 text-12">{m.chat}</p>
      <p className="mt-2 ml-auto flex w-fit items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-12 font-medium text-white">
        <EyeOff className="size-3.5" /> {m.hidden}
      </p>
    </div>
  )
}

function RatingVisual({ m }: { m: M }) {
  const side = (who: "man2" | "woman1") => (
    <div className={cn(panel, "flex flex-col items-center gap-2 px-4 py-3")}>
      <AvatarPhoto who={who} size={36} />
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }, (_, k) => (
          <Star key={k} className="size-3.5 fill-ink text-ink" />
        ))}
      </div>
    </div>
  )
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-3">
        {side("man2")}
        <span className="grid size-8 place-items-center rounded-full bg-white text-ink ring-1 ring-black/[0.05]">
          <ArrowLeftRight className="size-4" />
        </span>
        {side("woman1")}
      </div>
      <p className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-12 font-medium ring-1 ring-black/[0.05]">
        <Check className="size-3.5 text-success" /> {m.rating}
      </p>
    </div>
  )
}

function ReportVisual({ m }: { m: M }) {
  return (
    <div className={cn(panel, "w-full max-w-80 p-4")}>
      <div className="flex items-center gap-2.5">
        <span className="grid size-8 place-items-center rounded-full bg-paper">
          <LifeBuoy className="size-4" />
        </span>
        <p className="flex-1 text-14 font-semibold">{m.report}</p>
        <span className="relative flex size-2.5">
          <span className="absolute inline-flex size-full rounded-full bg-ink/40 motion-safe:animate-ping" />
          <span className="relative inline-flex size-2.5 rounded-full bg-ink" />
        </span>
      </div>
      {/* three-part progress: received, reviewing, resolved */}
      <div className="mt-4 grid grid-cols-3 gap-1.5">
        <span className="h-1.5 rounded-full bg-ink" />
        <span className="h-1.5 rounded-full bg-ink/50" />
        <span className="h-1.5 rounded-full bg-paper-strong" />
      </div>
      <p className="mt-2.5 text-12 text-body">{m.reportStatus}</p>
    </div>
  )
}

/**
 * Trust & safety as a SaaS-style bento grid: each feature shows a small product screen
 * on a faint dot grid. Identity gets the big tile; the banned list closes the grid in dark.
 */
export function Trust({ t, locale, showCta = true }: { t: T; locale: Locale; showCta?: boolean }) {
  const [identity, chat, ratings, report] = t.items
  return (
    <section id="trust" aria-labelledby="trust-title" className="py-12 lg:py-16">
      <PageContainer>
        <HomeHeading id="trust-title" kicker={t.eyebrow} title={t.title} subtitle={t.subtitle} />

        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-14 lg:grid-cols-12">
          <Card
            icon={ShieldCheck}
            title={identity.title}
            desc={identity.desc}
            visual={<VerifyVisual m={t.mock} />}
            className="md:col-span-2 lg:col-span-7 lg:row-span-2"
          />
          <Card icon={MessageCircle} title={chat.title} desc={chat.desc} visual={<ChatVisual m={t.mock} />} className="lg:col-span-5" />
          <Card icon={Star} title={ratings.title} desc={ratings.desc} visual={<RatingVisual m={t.mock} />} className="lg:col-span-5" />
          <Card icon={LifeBuoy} title={report.title} desc={report.desc} visual={<ReportVisual m={t.mock} />} className="lg:col-span-6" />

          {/* banned list: dark tile */}
          <li className="flex flex-col justify-between gap-8 rounded-tile bg-ink p-6 text-white sm:p-8 lg:col-span-6">
            <div>
              <span className="grid size-10 place-items-center rounded-full bg-ink-soft">
                <Ban aria-hidden className="size-5" strokeWidth={1.8} />
              </span>
              <h3 className="mt-5 text-20 font-semibold tracking-heading">{t.banned.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {t.banned.items.map((b) => (
                  <li key={b} className="flex items-center gap-1.5 rounded-full bg-ink-soft px-3 py-1.5 text-14 text-ink-muted">
                    <Ban aria-hidden className="size-3.5 opacity-70" /> {b}
                  </li>
                ))}
              </ul>
            </div>
            {showCta && (
              <PillLink href={href(locale, "safety")} tone="light" className="self-start">
                {t.cta}
              </PillLink>
            )}
          </li>
        </ul>
      </PageContainer>
    </section>
  )
}
