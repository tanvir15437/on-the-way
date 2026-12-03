import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

const variants = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/90",
  dark: "bg-foreground text-background hover:bg-foreground/90",
  highlight: "bg-highlight text-highlight-foreground hover:bg-highlight/90",
  light: "bg-card text-foreground hover:bg-surface",
  outline: "border bg-card text-foreground hover:bg-surface",
  "outline-dark": "border border-deep-foreground/25 text-deep-foreground hover:bg-deep-foreground/10",
} as const

/** Link styled as a button: 48px tall, 8px radius, optional arrow. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = true,
  className,
}: {
  href: string
  children: React.ReactNode
  variant?: keyof typeof variants
  arrow?: boolean
  className?: string
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 text-16 font-medium transition-colors duration-(--duration-fast)",
        variants[variant],
        className,
      )}
    >
      {children}
      {arrow && (
        <ArrowRight aria-hidden className="size-4 transition-transform duration-(--duration-base) group-hover:translate-x-0.5" />
      )}
    </Link>
  )
}

/** Text link with an arrow, for "see all" links inside sections. */
export function ArrowLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex min-h-tap items-center gap-1.5 font-semibold text-primary underline-offset-4 hover:underline",
        className,
      )}
    >
      {children}
      <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  )
}
