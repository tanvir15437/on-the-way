"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { cn } from "@/lib/utils"
import type { NavData, NavLink } from "./nav-types"

function TopLink({ link, className }: { link: NavLink; className?: string }) {
  const pathname = usePathname()
  const active = pathname === link.href
  return (
    <NavigationMenuItem className={className}>
      {/* classes go on NavigationMenuLink (not the child) so cn() replaces its rounded-lg / focus fill.
          Same shape and states as the ghost buttons next to it: round, grey on hover, ring on keyboard focus.
          The current page gets a darker blue-grey fill (nav-active) instead of an underline. */}
      <NavigationMenuLink
        asChild
        active={active}
        className={cn(
          navigationMenuTriggerStyle(),
          "h-tap rounded-full px-3.5 text-16 font-medium focus:bg-transparent hover:bg-muted focus-visible:bg-muted data-active:bg-nav-active data-active:hover:bg-nav-active data-active:focus:bg-nav-active",
        )}
      >
        <Link href={link.href} aria-current={active ? "page" : undefined}>
          {link.label}
        </Link>
      </NavigationMenuLink>
    </NavigationMenuItem>
  )
}

/**
 * Plain links, no dropdowns. Tablet: Services + Find. Desktop (≥1024): + How it works + Safety.
 */
export function DesktopNav({ nav }: { nav: NavData }) {
  return (
    <NavigationMenu aria-label={nav.label} className="hidden md:flex">
      <NavigationMenuList className="gap-1">
        <TopLink link={nav.services} />

        <TopLink link={nav.find} />
        <TopLink link={nav.howItWorks} className="hidden lg:block" />
        <TopLink link={nav.safety} className="hidden lg:block" />
      </NavigationMenuList>
    </NavigationMenu>
  )
}
