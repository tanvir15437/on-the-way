"use client"

import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

const isHome = (path: string) => /^\/(bn|en)\/?$/.test(path)

/**
 * Header frame. On the home page it floats over the video hero: transparent with light text at the top,
 * a dark bar once the page scrolls. Every other page keeps the light header.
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

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300",
        !overHero && "border-border/60 bg-background/85 backdrop-blur-md",
        overHero && "header-on-dark",
        overHero && !scrolled && "border-transparent bg-transparent",
        overHero && scrolled && "border-white/10 bg-neutral-950/85 backdrop-blur-md",
      )}
    >
      {children}
    </header>
  )
}
