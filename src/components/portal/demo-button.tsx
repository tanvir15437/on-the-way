"use client"

import { toast } from "sonner"
import { cn } from "@/lib/utils"

/** A button whose action does not exist yet: it only says so in a toast. Remove once the API is wired. */
export function DemoButton({
  message,
  variant = "outline",
  className,
  children,
}: {
  message: string
  variant?: "solid" | "outline" | "danger"
  className?: string
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={() => toast(message)}
      className={cn(
        "inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full px-4 text-14 font-medium whitespace-nowrap transition-colors",
        variant === "solid" && "bg-ink text-white hover:opacity-90",
        variant === "outline" && "border border-line text-ink hover:bg-paper",
        variant === "danger" && "border border-danger/30 text-danger hover:bg-danger-soft",
        className,
      )}
    >
      {children}
    </button>
  )
}
