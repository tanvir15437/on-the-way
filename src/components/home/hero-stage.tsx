"use client"

import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"
import { cn } from "@/lib/utils"

/**
 * Background clips, played one after another with a crossfade.
 * PLACEHOLDER stock footage (Mixkit License, see public/videos/CREDITS.md);
 * replace with real OnTheWay footage before launch.
 */
const clips = [
  { src: "/videos/parcel.mp4", poster: "/videos/parcel-poster.jpg" }, // parcel handed over at the door
  { src: "/videos/ride.mp4", poster: "/videos/ride-poster.jpg" }, // someone on the way by bike
  { src: "/videos/home-task.mp4", poster: "/videos/home-task-poster.jpg" }, // a job done at home
]

const CLIP_MS = 7000

/** Full-bleed video background for the hero, with a pause button (WCAG 2.2.2). */
export function HeroStage({
  labels,
  className,
  children,
}: {
  labels: { pause: string; play: string }
  className?: string
  children: React.ReactNode
}) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const videos = useRef<(HTMLVideoElement | null)[]>([])

  // Reduced motion: start paused (the first clip's poster stays).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true)
  }, [])

  // Play only the active clip, from the start.
  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return
      if (i === active && !paused) void v.play().catch(() => {})
      else v.pause()
    })
  }, [active, paused])

  // Move to the next clip; restart it just before it fades in.
  useEffect(() => {
    if (paused) return
    const id = window.setTimeout(() => {
      const next = (active + 1) % clips.length
      const v = videos.current[next]
      if (v) v.currentTime = 0
      setActive(next)
    }, CLIP_MS)
    return () => window.clearTimeout(id)
  }, [active, paused])

  return (
    <div className={cn("relative isolate overflow-hidden bg-ink text-white", className)}>
      <div aria-hidden className="absolute inset-0 -z-10">
        {clips.map((clip, i) => (
          <video
            key={clip.src}
            ref={(el) => {
              videos.current[i] = el
            }}
            src={clip.src}
            poster={clip.poster}
            muted
            loop
            playsInline
            preload={i === 0 ? "auto" : "metadata"}
            className={cn(
              "absolute inset-0 size-full object-cover transition-opacity duration-[1200ms] ease-out",
              i === active ? "opacity-100" : "opacity-0",
            )}
          />
        ))}
        {/* readability: dark on the text side and under the header, lighter on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/50 to-ink/10" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink/70 to-transparent" />
      </div>

      {children}

      {/* clip dots + pause, top right under the header (the bottom holds the proof and the trip card) */}
      <div className="pointer-events-none absolute inset-x-0 top-20 lg:top-24">
        <div className="mx-auto flex w-full max-w-page items-center justify-end gap-3 px-4 sm:px-6 lg:px-12">
          <div aria-hidden className="flex gap-1.5">
            {clips.map((clip, i) => (
              <span
                key={clip.src}
                className={cn(
                  "h-1 rounded-full bg-white transition-all duration-500",
                  i === active ? "w-6 opacity-100" : "w-2 opacity-40",
                )}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? labels.play : labels.pause}
            className="pointer-events-auto inline-flex size-tap items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-vivid focus-visible:outline-none"
          >
            {paused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
          </button>
        </div>
      </div>
    </div>
  )
}
