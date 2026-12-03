import { cn } from "@/lib/utils"

/**
 * PLACEHOLDER mark until the brand direction is chosen:
 * two points (here and there) joined by a dashed route.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn("size-8", className)}>
      <rect width="32" height="32" rx="9" className="fill-primary" />
      <path
        d="M9 22c2-9 12-3 14-12"
        fill="none"
        className="stroke-primary-foreground"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="0.1 4.2"
      />
      <circle cx="9" cy="22" r="3" className="fill-primary-foreground" />
      <circle cx="23" cy="10" r="3" className="fill-primary-foreground" />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LogoMark />
      <span className="text-20 font-bold tracking-tight">OnTheWay</span>
    </span>
  )
}
