import type { Metadata } from "next"
import { BadgeCheck, Check, CircleCheck, Hourglass, IdCard, Info, Lock, MapPinHouse, Phone, ScanFace, ShieldCheck, Upload, UserRoundPlus, type LucideIcon } from "lucide-react"
import { DemoButton } from "@/components/portal/demo-button"
import { Panel } from "@/components/portal/stat-strip"
import { StatusBadge, type Tone } from "@/components/shared/status-badge"
import { getDictionary, getLocale } from "@/i18n/dictionaries"
import { formatNumber } from "@/lib/money"
import { cn } from "@/lib/utils"

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).portal.verification.title }
}

const stepIcons: Record<string, LucideIcon> = { phone: Phone, nid: IdCard, selfie: ScanFace, address: MapPinHouse, contact: UserRoundPlus }
const stepStatus: Record<string, { tone: Tone; icon: LucideIcon }> = {
  done: { tone: "success", icon: CircleCheck },
  review: { tone: "warning", icon: Hourglass },
  todo: { tone: "neutral", icon: Upload },
}

/** Verification: level + progress, the steps one by one, then what it unlocks and the privacy promise. DEMO states. */
export default async function VerificationPage() {
  const locale = await getLocale()
  const t = await getDictionary()
  const v = t.portal.verification
  const done = v.steps.filter((s) => s.status === "done").length
  const total = v.steps.length

  return (
    <div className="grid grid-cols-1 gap-6 lg:gap-8">
      <div>
        <h1 className="font-display text-32 leading-[1.1] font-semibold text-ink sm:text-40">{v.title}</h1>
        <p className="mt-2 max-w-2xl text-16 text-body">{v.subtitle}</p>
        <p className="mt-1 flex items-center gap-2 text-14 text-body">
          <Info aria-hidden className="size-4 shrink-0" /> {t.portal.demo}
        </p>
      </div>

      {/* level + progress */}
      <section className="grid gap-5 rounded-tile bg-ink p-5 text-white sm:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-center lg:gap-10">
        <div className="flex items-center gap-4">
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-white text-ink">
            <BadgeCheck aria-hidden className="size-7" />
          </span>
          <div>
            <p className="text-14 text-white/70">{v.level.title}</p>
            <p className="font-display text-32 leading-none font-semibold">{v.level.current}</p>
          </div>
        </div>
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-16 font-semibold">{v.progress.replace("{done}", formatNumber(done, locale)).replace("{total}", formatNumber(total, locale))}</p>
            <p className="text-14 text-white/70 tabular-nums">{formatNumber(Math.round((done / total) * 100), locale)}%</p>
          </div>
          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={done}
            aria-label={v.level.title}
            className="mt-3 grid h-2.5 gap-1"
            style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}
          >
            {v.steps.map((s) => (
              <span key={s.key} className={cn("rounded-full", s.status === "done" ? "bg-white" : s.status === "review" ? "bg-white/45" : "bg-white/15")} />
            ))}
          </div>
          <p className="mt-3 text-14 text-white/80">{v.level.next}</p>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        <ol className="grid content-start gap-3 xl:col-span-3">
          {v.steps.map((s, i) => {
            const Icon = stepIcons[s.key]
            const st = stepStatus[s.status]
            return (
              <li key={s.key} className={cn("flex flex-wrap items-center gap-4 rounded-tile border p-4 sm:p-5", s.status === "todo" ? "border-ink/25" : "border-line")}>
                <span className="relative grid size-12 shrink-0 place-items-center rounded-full bg-paper text-ink">
                  <Icon aria-hidden className="size-5" />
                  <span className="absolute -top-1 -left-1 grid size-5 place-items-center rounded-full bg-white text-12 font-semibold text-ink ring-1 ring-line tabular-nums">
                    {formatNumber(i + 1, locale)}
                  </span>
                </span>
                <div className="min-w-0 flex-1 basis-56">
                  <h2 className="font-sans text-16 font-semibold text-ink">{s.title}</h2>
                  <p className="mt-0.5 text-14 text-body">{s.desc}</p>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge tone={st.tone} icon={st.icon} label={v.status[s.status as keyof typeof v.status]} />
                  {s.action && (
                    <DemoButton message={v.uploaded} variant="solid">
                      {s.action}
                    </DemoButton>
                  )}
                </div>
              </li>
            )
          })}
        </ol>

        <div className="grid content-start gap-6 xl:col-span-2">
          <Panel title={v.unlocks.title}>
            <ul className="grid gap-4">
              {v.unlocks.items.map((u) => (
                <li key={u.title} className="flex gap-3">
                  <span
                    className={cn(
                      "grid size-8 shrink-0 place-items-center rounded-full",
                      u.done ? "bg-success-soft text-success" : "bg-paper text-body",
                    )}
                  >
                    {u.done ? <Check aria-hidden className="size-4" strokeWidth={2.5} /> : <Lock aria-hidden className="size-4" />}
                  </span>
                  <span>
                    <span className="block text-16 font-semibold text-ink">{u.title}</span>
                    <span className="block text-14 text-body">{u.desc}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Panel>
          <section className="flex gap-3 rounded-tile bg-paper p-5 sm:p-6">
            <ShieldCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-success" />
            <div>
              <h2 className="font-sans text-16 font-semibold text-ink">{v.privacy.title}</h2>
              <p className="mt-1 text-14 text-body">{v.privacy.desc}</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
