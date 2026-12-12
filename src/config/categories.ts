import type { DummyPerson } from "@/components/shared/avatar-photo"
import type { RouteKey } from "@/config/routes"

/**
 * Popular task categories. PLACEHOLDER until categories come from the API: each one has a fixed route
 * folder under app/[lang]/(site)/categories/ and its copy in categoryPages.items.<slug>.
 */
export const categorySlugs = ["fan-repair", "bazar", "flat-visit"] as const
export type CategorySlug = (typeof categorySlugs)[number]

export const categoryRoute: Record<CategorySlug, RouteKey> = {
  "fan-repair": "catFan",
  bazar: "catBazar",
  "flat-visit": "catFlat",
}

// DUMMY photos and people. `service` picks the step-by-step list shown on the page;
// `workers` are indexes into findPage.workers.items, most relevant first.
export const categoryVisuals: Record<CategorySlug, { photo: string; service: "tasks" | "flat"; workers: number[]; people: DummyPerson[] }> = {
  "fan-repair": { photo: "/images/dummy/local-task.jpg", service: "tasks", workers: [0, 2, 3], people: ["woman1", "man3", "woman2"] },
  bazar: { photo: "/images/dummy/city-day.jpg", service: "tasks", workers: [2, 3, 0], people: ["man3", "woman2", "woman1"] },
  "flat-visit": { photo: "/images/dummy/flat-visit.jpg", service: "flat", workers: [1, 0, 2], people: ["man2", "woman1", "man3"] },
}
