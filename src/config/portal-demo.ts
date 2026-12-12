import type { TaskStatus } from "@/components/shared/status-badge"
import type { ServiceKey } from "@/components/site/nav-icons"

/**
 * DUMMY numbers for the portal until the API exists. Text (names, messages) lives in the dictionaries
 * (portal.*); only numbers that are the same in both languages are here.
 */

/** Taka kept per month, Jan → Dec (after the 7% fee). */
export const demoEarnings = [1200, 1800, 2400, 2100, 3200, 4100, 3600, 4800, 5200, 6100, 5600, 7450]

/** Bookings this month by status (order = bar order). */
export const demoStatusCounts: { status: TaskStatus; value: number }[] = [
  { status: "open", value: 3 },
  { status: "assigned", value: 2 },
  { status: "in_progress", value: 4 },
  { status: "awaiting_confirmation", value: 2 },
  { status: "completed", value: 12 },
  { status: "cancelled", value: 1 },
]

/** Completed bookings by service (order = categorical colour order). */
export const demoServiceCounts: { service: ServiceKey; value: number }[] = [
  { service: "send", value: 18 },
  { service: "ride", value: 14 },
  { service: "tasks", value: 11 },
  { service: "flat", value: 5 },
]

/** Wallet totals in poisha (DUMMY). */
export const demoWallet = {
  available: 532000,
  held: 77250,
  pending: 51150,
  withdrawn: 3840000,
}

/** Taka kept in 2026 by service (DUMMY; adds up to the monthly total above). */
export const demoEarningsByService: { service: ServiceKey; value: number }[] = [
  { service: "tasks", value: 18650 },
  { service: "send", value: 12400 },
  { service: "ride", value: 9800 },
  { service: "flat", value: 6700 },
]

/** Jobs done in 2026 (DUMMY). */
export const demoJobsDone = 48

/** How often the member was suggested to others this week (DUMMY). */
export const demoReach = { shown: 38, views: 12 }
