// Plain data passed from the server header to the client nav pieces.
export type NavLink = { label: string; href: string; desc?: string }

export type NavData = {
  label: string
  services: NavLink
  find: { label: string; items: (NavLink & { icon: "workers" | "trips" })[] }
  howItWorks: NavLink
  safety: NavLink
  fees: NavLink
  faq: NavLink
  about: NavLink
  contact: NavLink
  login: NavLink
  register: NavLink
  cta: NavLink
  brand: string
  menu: string
  closeMenu: string
}
