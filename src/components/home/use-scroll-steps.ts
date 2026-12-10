"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"

const desktopQuery = "(min-width: 64rem)"
function subscribeDesktop(onChange: () => void) {
  const mq = window.matchMedia(desktopQuery)
  mq.addEventListener("change", onChange)
  return () => mq.removeEventListener("change", onChange)
}

/** Sticky top offset of the stage, and how far the page scrolls while the stage is stuck. */
function measure(track: HTMLElement) {
  const stage = track.firstElementChild as HTMLElement | null
  if (!stage) return { offset: 0, room: track.offsetHeight - window.innerHeight }
  const offset = parseFloat(getComputedStyle(stage).top) || 0
  return { offset, room: track.offsetHeight - stage.offsetHeight }
}

/**
 * Scroll-driven steps for a tall "track" whose first child (the stage) is `position: sticky`
 * under the header (desktop only). The stage may be shorter than the screen.
 * `active` is the step the page has scrolled to; `goTo(i)` scrolls to the middle of step i.
 * The track has a fixed height, so content changing size never moves the scroll position.
 */
export function useScrollSteps(n: number) {
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const desktop = useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(desktopQuery).matches,
    () => false,
  )

  useEffect(() => {
    if (!desktop) return
    let frame = 0
    const update = () => {
      frame = 0
      const el = track.current
      if (!el) return
      const { offset, room } = measure(el)
      const progress = room > 0 ? Math.min(Math.max((offset - el.getBoundingClientRect().top) / room, 0), 1) : 0
      setActive(Math.min(n - 1, Math.floor(progress * n)))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      cancelAnimationFrame(frame)
    }
  }, [desktop, n])

  const goTo = (i: number) => {
    const el = track.current
    if (!el || !desktop) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const { offset, room } = measure(el)
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollTo({ top: top - offset + ((i + 0.5) / n) * room, behavior: smooth ? "smooth" : "auto" })
  }

  return { track, active, desktop, goTo }
}
