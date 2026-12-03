import type { Metadata } from "next"
import { AlertTriangle, Inbox, Plus, RotateCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Skeleton } from "@/components/ui/skeleton"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { LanguageSwitch } from "@/components/shared/language-switch"
import { MoneyBreakdown } from "@/components/shared/money-breakdown"
import { TaskStatusBadge, taskStatus, type TaskStatus } from "@/components/shared/status-badge"
import { getDictionary, getLocale } from "@/i18n/dictionaries"
import { previewBreakdown } from "@/lib/money"

// Internal living style guide. Not for search engines.
export const metadata: Metadata = { title: "Design system", robots: { index: false } }

const colors = [
  ["primary", "bg-primary"],
  ["primary-soft", "bg-primary-soft"],
  ["foreground", "bg-foreground"],
  ["muted-foreground", "bg-muted-foreground"],
  ["surface", "bg-surface"],
  ["border", "bg-border"],
  ["success", "bg-success"],
  ["warning", "bg-warning"],
  ["danger", "bg-danger"],
  ["info", "bg-info"],
] as const

// Full size scale: [class, px, line height]
const sizeScale = [
  ["text-72", 72, "110%"],
  ["text-64", 64, "120%"],
  ["text-56", 56, "125%"],
  ["text-48", 48, "130%"],
  ["text-40", 40, "130%"],
  ["text-32", 32, "140%"],
  ["text-24", 24, "140%"],
  ["text-20", 20, "155%"],
  ["text-18", 18, "155%"],
  ["text-16", 16, "155%"],
  ["text-14", 14, "155%"],
  ["text-12", 12, "155%"],
  ["text-10", 10, "155%"],
] as const

const weights = [
  ["font-normal", "Regular 400"],
  ["font-medium", "Medium 500"],
  ["font-semibold", "Semibold 600"],
  ["font-bold", "Bold 700"],
] as const

// Responsive roles: [class, mobile, tablet, desktop]
const roles = [
  ["type-display", 40, 56, 72],
  ["type-h1", 32, 48, 64],
  ["type-h2", 24, 32, 48],
  ["type-h3", 20, 24, 32],
  ["type-h4", 18, 20, 24],
  ["type-body-lg", 18, 18, 20],
  ["type-body", 16, 16, 16],
  ["type-small", 14, 14, 14],
  ["type-caption", 12, 12, 12],
  ["type-micro", 10, 10, 10],
] as const

const sampleBn = "যেখানে আপনি যেতে পারবেন না"
const sampleEn = "Where you cannot go"

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4 border-t py-8">
      <h2 className="text-20 font-semibold">{title}</h2>
      {children}
    </section>
  )
}

export default async function DesignSystemPage() {
  const locale = await getLocale()
  const t = await getDictionary()
  const money = previewBreakdown(40000) // 400 tk task, as in Journey A

  return (
    <main className="mx-auto max-w-5xl px-4 pb-24 sm:px-6">
      <header className="flex items-center justify-between gap-4 py-6">
        <div>
          <p className="text-14 font-medium text-primary">{t.common.brand}</p>
          <h1 className="text-24 font-bold">Design system</h1>
          <p className="text-14 text-muted-foreground">Placeholder tokens from the brief, until the brand direction is chosen.</p>
        </div>
        <LanguageSwitch current={locale} label={t.common.switchLanguage} />
      </header>

      <Section title="Colour tokens">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {colors.map(([name, cls]) => (
            <div key={name} className="overflow-hidden rounded-xl border">
              <div className={`h-16 ${cls}`} />
              <p className="px-3 py-2 font-mono text-12">{name}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Type roles (responsive — resize the window)">
        <p className="text-14 text-muted-foreground">
          Use these for headings. Mobile → tablet (≥768) → desktop (≥1024).
        </p>
        <div className="space-y-6">
          {roles.map(([cls, m, t2, d]) => (
            <div key={cls} className="border-b pb-4">
              <p className="font-mono text-12 text-muted-foreground">
                {cls} · {m} → {t2} → {d}px
              </p>
              <p className={cls}>{sampleBn}</p>
              <p className={cls}>{sampleEn}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Size scale (fixed, with line height)">
        <div className="space-y-4 overflow-x-auto">
          {sizeScale.map(([cls, px, lh]) => (
            <div key={cls}>
              <p className="font-mono text-12 text-muted-foreground">
                {cls} · {px}px / {lh}
              </p>
              <p className={`${cls} whitespace-nowrap`}>
                {sampleBn} · {sampleEn}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Weights">
        <div className="grid gap-3 sm:grid-cols-2">
          {weights.map(([cls, name]) => (
            <div key={cls} className="rounded-xl border p-4">
              <p className="font-mono text-12 text-muted-foreground">{name}</p>
              <p className={`text-24 ${cls}`}>{sampleBn}</p>
              <p className={`text-24 ${cls}`}>{sampleEn} 0123456789</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Buttons (min 44px tap)">
        <div className="flex flex-wrap items-center gap-3">
          <Button>কাজ করিয়ে নিন</Button>
          <Button variant="outline">Worker দেখুন</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">বাতিল করুন</Button>
          <Button variant="link">Link</Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="lg">
            <Plus data-icon="inline-start" aria-hidden /> Large · 48px
          </Button>
          <Button>Default · 44px</Button>
          <Button size="sm">Small · 36px (desktop only)</Button>
          <Button size="icon" aria-label="Add">
            <Plus aria-hidden />
          </Button>
        </div>
      </Section>

      <Section title="Form fields">
        <div className="grid max-w-md gap-4">
          <div className="grid gap-2">
            <Label htmlFor="ds-title">কাজের শিরোনাম</Label>
            <Input id="ds-title" placeholder="যেমন: ফ্যান মেরামত" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="ds-budget">বাজেট (টাকা)</Label>
            <Input id="ds-budget" inputMode="numeric" aria-invalid defaultValue="০১৭১২৩৪৫৬৭৮" />
            <p className="flex items-center gap-1.5 text-14 text-danger">
              <AlertTriangle aria-hidden className="size-4" /> ফোন নম্বর লেখা যাবে না।
            </p>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="ds-notes">নোট</Label>
            <Textarea id="ds-notes" placeholder="কী কী দেখতে হবে লিখুন" />
          </div>
        </div>
      </Section>

      <Section title="OTP input (6 digits)">
        <InputOTP maxLength={6} aria-label="OTP">
          <InputOTPGroup>
            {Array.from({ length: 6 }, (_, i) => (
              <InputOTPSlot key={i} index={i} />
            ))}
          </InputOTPGroup>
        </InputOTP>
      </Section>

      <Section title="Task status badges">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(taskStatus) as TaskStatus[]).map((s) => (
            <TaskStatusBadge key={s} status={s} label={t.status.task[s]} />
          ))}
        </div>
      </Section>

      <Section title="MoneyBreakdown (400 tk task)">
        <MoneyBreakdown
          className="max-w-sm"
          locale={locale}
          lines={[
            { label: t.money.price, poisha: money.price },
            { label: t.money.serviceFee, poisha: money.clientFee },
          ]}
          total={{ label: t.money.youPay, poisha: money.clientPays }}
          note={t.money.heldNote}
        />
      </Section>

      <Section title="List states: loading · empty · error">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-3 rounded-xl border p-4" aria-busy>
            <Skeleton className="h-5 w-2/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-1/2" />
          </div>
          <div className="flex flex-col items-center gap-2 rounded-xl border p-4 text-center">
            <Inbox aria-hidden className="size-8 text-muted-foreground" />
            <p className="font-medium">এখনো কোনো কাজ নেই</p>
            <p className="text-14 text-muted-foreground">প্রথম কাজটা পোস্ট করুন।</p>
            <Button size="sm">কাজ পোস্ট করুন</Button>
          </div>
          <div className="flex flex-col items-center gap-2 rounded-xl border border-danger/30 bg-danger-soft p-4 text-center">
            <AlertTriangle aria-hidden className="size-8 text-danger" />
            <p className="font-medium">লোড করা যায়নি</p>
            <p className="text-14 text-muted-foreground">ইন্টারনেট দেখে আবার চেষ্টা করুন।</p>
            <Button size="sm" variant="outline">
              <RotateCw data-icon="inline-start" aria-hidden /> আবার চেষ্টা
            </Button>
          </div>
        </div>
      </Section>
    </main>
  )
}
