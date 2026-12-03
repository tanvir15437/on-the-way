import { MapPin } from "lucide-react"
import { Container } from "@/components/site/container"
import type { Dictionary } from "@/i18n/dictionaries"

/**
 * A moving strip of routes and tasks (reference: Movexa logo strip).
 * The second copy is aria-hidden; reduced-motion users get a still, wrapped list.
 */
export function Popular({ t }: { t: Dictionary["home"]["routes"] }) {
  const list = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-8 pr-8">
      {t.items.map((item) => (
        <li key={item} className="inline-flex items-center gap-2 text-16 font-medium whitespace-nowrap text-muted-foreground">
          <MapPin aria-hidden className="size-4 text-primary" />
          {item}
        </li>
      ))}
    </ul>
  )

  return (
    <section aria-labelledby="popular-title" className="border-y bg-card py-6">
      <Container className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-10">
        <h2 id="popular-title" className="shrink-0 text-14 font-semibold">
          {t.title}
        </h2>
        <div className="min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
          <div className="flex w-max animate-marquee motion-reduce:w-auto motion-reduce:flex-wrap">
            {list(false)}
            <div className="motion-reduce:hidden">{list(true)}</div>
          </div>
        </div>
      </Container>
    </section>
  )
}
