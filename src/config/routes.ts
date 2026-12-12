import type { Locale } from "@/i18n/config"

// Every path in the site, without the locale prefix. Pages that are not
// built yet still get a path here so links stay in one place.
export const routes = {
  home: "/",
  howItWorks: "/how-it-works",
  services: "/services",
  send: "/services/send",
  ride: "/services/ride",
  tasks: "/services/tasks",
  flat: "/services/flat-visit",
  find: "/find",
  workers: "/find#workers",
  trips: "/find#trips",
  safety: "/safety",
  bannedItems: "/safety#banned-items",
  fees: "/fees",
  faq: "/faq",
  about: "/about",
  contact: "/contact",
  becomeWorker: "/become-a-worker",
  becomeTraveller: "/become-a-traveller",
  login: "/login",
  register: "/register",
  newTask: "/tasks/new",
  terms: "/terms",
  privacy: "/privacy",
  receive: "/how-it-works#receiving",
  // Logged-in portal
  dashboard: "/dashboard",
  forYou: "/for-you",
  preferences: "/preferences",
  messages: "/messages",
  bookings: "/bookings",
  myPosts: "/my-posts",
  wallet: "/wallet",
  earnings: "/earnings",
  verification: "/verification",
  profile: "/profile",
  settings: "/settings",
  // Popular shortcuts (placeholder slugs until categories come from the API)
  catFan: "/categories/fan-repair",
  catBazar: "/categories/bazar",
  catFlat: "/categories/flat-visit",
  routeDhakaBarishal: "/find?from=dhaka&to=barishal#trips",
} as const

export type RouteKey = keyof typeof routes

/** "/fees" + "en" → "/en/fees" */
export function href(locale: Locale, key: RouteKey): string {
  const path = routes[key]
  return path === "/" ? `/${locale}` : `/${locale}${path}`
}
