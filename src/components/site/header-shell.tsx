"use client"

import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

const isHome = (path: string) => /^\/(bn|en)\/?$/.test(path)

/**
 * Header frame (reference: Aquora). The nav lives in a white pill, so only the logo changes colour:
 * on the home page it floats over the video hero with a white logo, then gets a light bar once the
 * page scrolls. Every other page keeps the light bar.
 */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  const overHero = isHome(usePathname())
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    if (!overHero) return
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [overHero])

  const onDark = overHero && !scrolled

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-[background-color,border-color,color] duration-300",
        onDark ? "border-transparent bg-transparent text-white" : "border-line bg-white/85 text-ink backdrop-blur-md",
      )}
    >
      {children}
    </header>
  )
}
