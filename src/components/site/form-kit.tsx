import { cn } from "@/lib/utils"

/**
 * Form pieces in the home look (contact, post a task): 48px rounded fields with a mild stroke,
 * label above, hint or error below. The error replaces the hint and is announced.
 */

export const fieldClass =
  "w-full rounded-card border border-input bg-white px-4 text-16 text-ink placeholder:text-body/60 outline-none transition-[border-color,box-shadow] focus-visible:border-ink focus-visible:ring-3 focus-visible:ring-ink/10 aria-invalid:border-danger aria-invalid:ring-danger/10"

export function Field({
  id,
  label,
  hint,
  error,
  className,
  children,
}: {
  id: string
  label: string
  hint?: string
  error?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn("grid content-start gap-2", className)}>
      <label htmlFor={id} className="text-16 font-medium text-ink">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-14 text-danger">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="text-14 text-body">
            {hint}
          </p>
        )
      )}
    </div>
  )
}

/** aria props for a field's control, matching the ids Field renders. */
export function describe(id: string, error?: string, hint?: string) {
  return {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : hint ? `${id}-hint` : undefined,
  } as const
}
