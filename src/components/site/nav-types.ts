// Plain data passed from the server header to the client nav pieces.
export type NavLink = { label: string; href: string; desc?: string }

export type NavData = {
  label: string
  services: NavLink
  find: NavLink
  howItWorks: NavLink
  safety: NavLink
  fees: NavLink
  faq: NavLink
  about: NavLink
  contact: NavLink
  earn: { label: string; links: NavLink[] }
  login: NavLink
  register: NavLink
  cta: NavLink
  brand: string
  menu: string
  closeMenu: string
}
