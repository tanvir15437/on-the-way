import type { Metadata } from "next"
import { Info, Star } from "lucide-react"
import { ProfileEditor } from "@/components/portal/profile-editor"
import { Panel } from "@/components/portal/stat-strip"
import { AvatarPhoto, type DummyPerson } from "@/components/shared/avatar-photo"
import { navIcons, type ServiceKey } from "@/components/site/nav-icons"
import { demoJobsDone } from "@/config/portal-demo"
import { getDictionary, getLocale } from "@/i18n/dictionaries"
import { formatNumber } from "@/lib/money"
import { cn } from "@/lib/utils"

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).portal.profile.title }
}

// DUMMY faces for reviewers, by position.
const reviewers: DummyPerson[] = ["man1", "woman2", "woman1", "woman2"]
const RATING = 4.9
const REVIEWS = 41

/** Profile: live preview of the public card next to the edit form, then reviews. DEMO data. */
export default async function ProfilePage() {
  const locale = await getLocale()
  const t = await getDictionary()
  const pr = t.portal.profile

  return (
    <div className="grid grid-cols-1 gap-6 lg:gap-8">
      <div>
        <h1 className="font-display text-32 leading-[1.1] font-semibold text-ink sm:text-40">{pr.title}</h1>
        <p className="mt-2 text-16 text-body">{pr.subtitle}</p>
        <p className="mt-1 flex items-center gap-2 text-14 text-body">
          <Info aria-hidden className="size-4 shrink-0" /> {t.portal.demo}
        </p>
      </div>

      <ProfileEditor t={pr} name={t.portal.user.fullName} services={t.nav.serviceItems} rating={RATING} reviews={REVIEWS} jobs={demoJobsDone} locale={locale} />

      <Panel title={pr.reviewsTitle} caption={`${formatNumber(RATING, locale)} · ${pr.preview.reviews.replace("{n}", formatNumber(REVIEWS, locale))}`}>
        <ul className="grid gap-4 md:grid-cols-2">
          {pr.reviews.map((r, i) => {
            const Icon = navIcons[r.service as ServiceKey]
            return (
              <li key={r.name + r.at} className="grid content-start gap-3 rounded-card bg-paper p-4">
                <div className="flex items-center gap-3">
                  <AvatarPhoto who={reviewers[i % reviewers.length]} size={40} />
                  <div className="min-w-0 flex-1">
                    <p className="text-16 font-semibold text-ink">{r.name}</p>
                    <p className="flex items-center gap-1.5 text-14 text-body">
                      <Icon aria-hidden className="size-3.5" /> {t.nav.serviceItems[r.service as ServiceKey].title} · {r.at}
                    </p>
                  </div>
                  <p className="flex shrink-0" aria-label={`${formatNumber(r.rating, locale)} / ${formatNumber(5, locale)}`}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} aria-hidden className={cn("size-4", n <= r.rating ? "fill-warning text-warning" : "text-line")} />
                    ))}
                  </p>
                </div>
                <p className="text-16 text-ink">{r.text}</p>
              </li>
            )
          })}
        </ul>
      </Panel>
    </div>
  )
}
