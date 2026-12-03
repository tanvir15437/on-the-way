import { Bike, House, Package, Route, Users, Wrench, type LucideIcon } from "lucide-react"

export type ServiceKey = "send" | "ride" | "tasks" | "flat"
export const serviceKeys: ServiceKey[] = ["send", "ride", "tasks", "flat"]

// One icon per service, used in nav, home and footer so they always match.
export const navIcons: Record<ServiceKey | "workers" | "trips", LucideIcon> = {
  send: Package,
  ride: Bike,
  flat: House,
  tasks: Wrench,
  workers: Users,
  trips: Route,
}
