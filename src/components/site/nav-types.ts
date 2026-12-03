// Plain data passed from the server header to the client nav pieces.
export type NavLink = { label: string; href: string; desc?: string }

export type NavData = {
  label: string
  services: { label: string; items: (NavLink & { icon: "send" | "ride" | "tasks" | "flat" })[] }
  popular: { label: string; items: NavLink[] }
  find: { label: string; items: (NavLink & { icon: "workers" | "trips" })[] }
  howItWorks: NavLink
  safety: NavLink
  fees: NavLink
  faq: NavLink
  about: NavLink
  contact: NavLink
  becomeWorker: NavLink
  becomeTraveller: NavLink
  earnLabel: string
  login: NavLink
  register: NavLink
  cta: NavLink
  brand: string
  menu: string
  closeMenu: string
}
