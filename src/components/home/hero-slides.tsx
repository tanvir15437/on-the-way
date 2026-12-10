"use client"

import { useEffect, useState, useSyncExternalStore } from "react"
import Image from "next/image"
import { Pause, Play } from "lucide-react"
import { cn } from "@/lib/utils"

/**
 * Hero photos, one after another with a crossfade. DUMMY photos (see public/images/dummy/CREDITS.md):
 * one per service, in service order. Replace with real OnTheWay photos before launch.
 */
const slides = [
  { src: "/images/dummy/send-documents.jpg", position: "50% 50%" },
  { src: "/images/dummy/ride-bike.jpg", position: "40% 50%" },
  { src: "/images/dummy/local-task.jpg", position: "50% 35%" },
  { src: "/images/dummy/flat-visit.jpg", position: "50% 50%" },
]

const SLIDE_MS = 5000

const reducedMotionQuery = "(prefers-reduced-motion: reduce)"
function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(reducedMotionQuery)
  mq.addEventListener("change", onChange)
  return () => mq.removeEventListener("change", onChange)
}

/** Rotating photo with a pause button (WCAG 2.2.2). Reduced motion: stays on the first photo until played. */
export function HeroSlides({
  labels,
  className,
  children,
}: {
  labels: { pause: string; play: string }
  className?: string
  children?: React.ReactNode
}) {
  const [active, setActive] = useState(0)
  // null = the visitor has not pressed the button yet; then reduced motion decides.
  const [userPaused, setUserPaused] = useState<boolean | null>(null)
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false,
  )
  const paused = userPaused ?? reducedMotion

  useEffect(() => {
    if (paused) return
    const id = window.setTimeout(() => setActive((a) => (a + 1) % slides.length), SLIDE_MS)
    return () => window.clearTimeout(id)
  }, [active, paused])

  return (
    <div className={cn("relative isolate overflow-hidden bg-ink", className)}>
      {slides.map((s, i) => (
        <Image
          key={s.src}
          src={s.src}
          alt=""
          fill
          preload={i === 0}
          sizes="(min-width: 1024px) 45vw, 95vw"
          style={{ objectPosition: s.position }}
          className={cn(
            "-z-10 object-cover transition-[opacity,scale] duration-[1200ms] ease-out",
            i === active ? "scale-100 opacity-100" : "scale-105 opacity-0",
          )}
        />
      ))}

      {children}

      <div className="absolute bottom-4 left-4 flex items-center gap-3 sm:bottom-5 sm:left-5">
        <button
          type="button"
          onClick={() => setUserPaused(!paused)}
          aria-label={paused ? labels.play : labels.pause}
          className="inline-flex size-12 items-center justify-center rounded-full bg-white/85 text-ink backdrop-blur hover:bg-white focus-visible:ring-2 focus-visible:ring-vivid focus-visible:outline-none"
        >
          {paused ? <Play aria-hidden className="size-4 fill-ink" /> : <Pause aria-hidden className="size-4 fill-ink" />}
        </button>
        <div aria-hidden className="flex gap-1.5">
          {slides.map((s, i) => (
            <span
              key={s.src}
              className={cn("h-1.5 rounded-full bg-white transition-all duration-500", i === active ? "w-6" : "w-1.5 opacity-60")}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
