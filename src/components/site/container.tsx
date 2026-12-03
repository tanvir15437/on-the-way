import { cn } from "@/lib/utils"

/** Page width + side padding. 360px phones get 16px sides. */
export function Container({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)} {...props} />
}

/** Vertical rhythm for home and content sections. */
export function Section({ className, ...props }: React.ComponentProps<"section">) {
  return <section className={cn("py-16 md:py-24", className)} {...props} />
}

/** Small bordered badge above a heading: [● Services]. */
export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: React.ReactNode
  tone?: "light" | "dark"
  className?: string
}) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 rounded-md border px-2.5 py-1 text-12 font-medium",
        tone === "light" ? "bg-card text-foreground" : "border-deep-border bg-deep-foreground/5 text-deep-foreground",
        className,
      )}
    >
      <span aria-hidden className={cn("size-1.5 rounded-full", tone === "light" ? "bg-primary" : "bg-deep-accent")} />
      {children}
    </p>
  )
}

/** Badge + title (+ subtitle). Centered by default, like the references. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "light",
  id,
  className,
  children,
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: "start" | "center"
  tone?: "light" | "dark"
  id?: string
  className?: string
  children?: React.ReactNode
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
      <h2 id={id} className="mt-4 type-h2 text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className={cn("mt-4 type-body-lg", tone === "light" ? "text-muted-foreground" : "text-deep-muted")}>{subtitle}</p>
      )}
      {children}
    </div>
  )
}
