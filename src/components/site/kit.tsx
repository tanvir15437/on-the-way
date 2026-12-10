import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { cn } from "@/lib/utils"

/**
 * Small building blocks for the home look (reference: Aquora template):
 * 1200px page width, "/Label" kickers, pill buttons with a round arrow, check circles.
 */

export function PageContainer({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-page px-4 sm:px-6 lg:px-12", className)} {...props} />
}

/** "/About us" style label above a heading. */
export function Kicker({ children, tone = "light", className }: { children: React.ReactNode; tone?: "light" | "dark"; className?: string }) {
  return (
    <p className={cn("text-16 font-medium", tone === "light" ? "text-body" : "text-ink-muted", className)}>
      <span aria-hidden>/</span>
      {children}
    </p>
  )
}

/** Kicker + section title (+ subtitle). */
export function HomeHeading({
  kicker,
  title,
  subtitle,
  id,
  align = "center",
  tone = "light",
  className,
  children,
}: {
  kicker?: string
  title: string
  subtitle?: string
  id?: string
  align?: "start" | "center"
  tone?: "light" | "dark"
  className?: string
  children?: React.ReactNode
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {kicker && <Kicker tone={tone}>{kicker}</Kicker>}
      <h2 id={id} className={cn("mt-4 type-section text-balance", tone === "light" ? "text-ink" : "text-white")}>
        {title}
      </h2>
      {subtitle && (
        <p className={cn("mt-5 text-18", align === "center" && "mx-auto max-w-xl", tone === "light" ? "text-body" : "text-ink-muted")}>
          {subtitle}
        </p>
      )}
      {children}
    </div>
  )
}

const pillTones = {
  dark: { pill: "bg-ink text-white", circle: "bg-white text-ink" },
  light: { pill: "bg-white text-ink", circle: "bg-ink text-vivid" },
  vivid: { pill: "bg-vivid text-ink", circle: "bg-white text-ink" },
} as const

/** Text that rolls up to a copy of itself on hover. The copy is hidden from screen readers. */
function RollText({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative block overflow-hidden">
      <span className="block transition-transform duration-(--duration-base) ease-(--ease-calm) group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden
        className="absolute inset-x-0 top-full block transition-transform duration-(--duration-base) ease-(--ease-calm) group-hover:-translate-y-full"
      >
        {children}
      </span>
    </span>
  )
}

/** The round arrow at the end of a pill. */
export function ArrowCircle({ tone = "dark" }: { tone?: keyof typeof pillTones }) {
  return (
    <span aria-hidden className={cn("grid size-9 shrink-0 place-items-center rounded-full", pillTones[tone].circle)}>
      <ArrowRight className="size-4.5 transition-transform duration-(--duration-base) group-hover:translate-x-0.5" />
    </span>
  )
}

const pillBase =
  "group inline-flex min-h-11 items-center gap-4 rounded-full py-1 pr-1 pl-5 text-16 font-medium whitespace-nowrap transition-[box-shadow,transform] duration-(--duration-base) hover:shadow-lg hover:shadow-black/10"

/** Main link button of the home look: pill with label and a round arrow. */
export function PillLink({
  href,
  children,
  tone = "dark",
  className,
}: {
  href: string
  children: React.ReactNode
  tone?: keyof typeof pillTones
  className?: string
}) {
  return (
    <Link href={href} className={cn(pillBase, pillTones[tone].pill, className)}>
      <RollText>{children}</RollText>
      <ArrowCircle tone={tone} />
    </Link>
  )
}

/** Same look as PillLink, for form submit buttons. */
export function PillButton({
  children,
  tone = "dark",
  className,
  ...props
}: React.ComponentProps<"button"> & { tone?: keyof typeof pillTones }) {
  return (
    <button className={cn(pillBase, pillTones[tone].pill, className)} {...props}>
      <RollText>{children}</RollText>
      <ArrowCircle tone={tone} />
    </button>
  )
}

/** Secondary pill: outline, no arrow. */
export function GhostPillLink({
  href,
  children,
  tone = "light",
  className,
}: {
  href: string
  children: React.ReactNode
  tone?: "light" | "dark"
  className?: string
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex min-h-11 items-center justify-center rounded-full border px-5 text-16 font-medium whitespace-nowrap transition-colors duration-(--duration-fast)",
        tone === "light" ? "border-line bg-white text-ink hover:bg-mint" : "border-white/30 text-white hover:bg-white/10",
        className,
      )}
    >
      <RollText>{children}</RollText>
    </Link>
  )
}

/** Outlined round check used in lists. */
export function CheckCircle({ tone = "light", className }: { tone?: "light" | "dark" | "vivid"; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-5 shrink-0 place-items-center rounded-full border",
        tone === "light" && "border-ink text-ink",
        tone === "dark" && "border-white text-white",
        tone === "vivid" && "border-vivid text-vivid",
        className,
      )}
    >
      <Check className="size-3" strokeWidth={3} />
    </span>
  )
}
