import type { DummyPerson } from "@/components/shared/avatar-photo"
import type { ServiceKey } from "@/components/site/nav-icons"

/** URL slug ↔ service key. Slugs match routes.ts (/services/<slug>). */
export const serviceSlugs: Record<string, ServiceKey> = {
  send: "send",
  ride: "ride",
  tasks: "tasks",
  "flat-visit": "flat",
}

// DUMMY photos and people until real ones exist (see public/images/dummy/CREDITS.md).
export const serviceVisuals: Record<ServiceKey, { photo: string; who: DummyPerson }> = {
  send: { photo: "/images/dummy/send-documents.jpg", who: "man1" },
  ride: { photo: "/images/dummy/ride-bike.jpg", who: "man3" },
  tasks: { photo: "/images/dummy/local-task.jpg", who: "woman1" },
  flat: { photo: "/images/dummy/flat-visit.jpg", who: "man2" },
}
