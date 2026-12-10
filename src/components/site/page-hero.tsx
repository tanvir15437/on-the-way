import Image from "next/image"
import { Kicker, PageContainer } from "@/components/site/kit"

/**
 * Hero for every inner page (first used on /services): a rounded photo panel with a dark fade,
 * "/Kicker", the page title (hero size, display font), an 18px subtitle and the page's buttons.
 * 120px from the header to the text on desktop, like the home hero.
 */
export function PageHero({
  id,
  kicker,
  title,
  subtitle,
  photo,
  photoPosition = "50% 50%",
  children,
}: {
  id: string
  kicker: string
  title: string
  subtitle: string
  photo: string
  photoPosition?: string
  /** Buttons, usually a light PillLink and a dark GhostPillLink. */
  children?: React.ReactNode
}) {
  return (
    <section aria-labelledby={id} className="px-2 pt-2 sm:px-4 lg:px-6">
      <div className="relative isolate overflow-hidden rounded-panel bg-ink">
        <Image src={photo} alt="" fill preload sizes="100vw" className="-z-10 object-cover" style={{ objectPosition: photoPosition }} />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/70 to-ink/40 lg:bg-gradient-to-r lg:from-ink/85 lg:via-ink/55 lg:to-ink/10"
        />
        <PageContainer className="pt-24 pb-14 sm:pb-16 lg:pt-28 lg:pb-20">
          <div className="max-w-2xl text-white">
            <Kicker tone="dark">{kicker}</Kicker>
            <h1 id={id} className="mt-4 type-hero text-balance">
              {title}
            </h1>
            <p className="mt-5 max-w-xl text-18 text-ink-muted">{subtitle}</p>
            {children && <div className="mt-9 flex flex-wrap items-center gap-3">{children}</div>}
          </div>
        </PageContainer>
      </div>
    </section>
  )
}
