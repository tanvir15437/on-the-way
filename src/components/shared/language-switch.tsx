"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Languages } from "lucide-react"
import { Button } from "@/components/ui/button"
import { localeCookie, type Locale } from "@/i18n/config"
import { cn } from "@/lib/utils"

/** Swaps /bn/... ↔ /en/... on the same page and remembers the choice. */
export function LanguageSwitch({
  current,
  label,
  shortLabel,
  className,
}: {
  current: Locale
  label: string
  /** Shown below 768px when given (e.g. "EN"). */
  shortLabel?: string
  className?: string
}) {
  const pathname = usePathname()
  const next: Locale = current === "bn" ? "en" : "bn"
  const href = pathname.replace(/^\/(bn|en)(?=\/|$)/, `/${next}`)

  return (
    <Button asChild variant="ghost" className={className}>
      <Link
        href={href}
        hrefLang={next}
        lang={next}
        aria-label={label}
        onClick={() => {
          document.cookie = `${localeCookie}=${next}; path=/; max-age=31536000; samesite=lax`
        }}
      >
        <Languages data-icon="inline-start" aria-hidden className={cn(shortLabel && "hidden md:block")} />
        {shortLabel ? (
          <>
            <span className="md:hidden">{shortLabel}</span>
            <span className="hidden md:inline">{label}</span>
          </>
        ) : (
          label
        )}
      </Link>
    </Button>
  )
}
