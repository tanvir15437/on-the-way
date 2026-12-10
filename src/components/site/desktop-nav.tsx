"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { cn } from "@/lib/utils"
import { navIcons } from "./nav-icons"
import type { NavData, NavLink } from "./nav-types"

function IconTile({ icon }: { icon: keyof typeof navIcons }) {
  const Icon = navIcons[icon]
  return (
    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
      <Icon aria-hidden className="size-5" />
    </span>
  )
}

function RichLink({ link, icon }: { link: NavLink; icon: keyof typeof navIcons }) {
  return (
    <NavigationMenuLink asChild>
      <Link href={link.href} className="flex items-start gap-3 rounded-lg p-3 hover:bg-muted focus-visible:bg-muted">
        <IconTile icon={icon} />
        <span>
          <span className="block text-16 font-semibold">{link.label}</span>
          {link.desc && <span className="block text-14 text-muted-foreground">{link.desc}</span>}
        </span>
      </Link>
    </NavigationMenuLink>
  )
}

function TopLink({ link, className }: { link: NavLink; className?: string }) {
  const pathname = usePathname()
  const active = pathname === link.href
  return (
    <NavigationMenuItem className={className}>
      <NavigationMenuLink asChild active={active}>
        <Link
          href={link.href}
          aria-current={active ? "page" : undefined}
          className={cn(
            navigationMenuTriggerStyle(),
            "rounded-full text-16",
            active && "underline decoration-2 underline-offset-8 decoration-primary",
          )}
        >
          {link.label}
        </Link>
      </NavigationMenuLink>
    </NavigationMenuItem>
  )
}

/**
 * Tablet: Services (link) + Find. Desktop (≥1024): + How it works + Safety.
 * The Find dropdown opens on click/tap and keyboard, not hover only (Radix handles both).
 */
export function DesktopNav({ nav }: { nav: NavData }) {
  return (
    <NavigationMenu aria-label={nav.label} className="hidden md:flex">
      <NavigationMenuList>
        <TopLink link={nav.services} />

        <NavigationMenuItem>
          <NavigationMenuTrigger className="rounded-full text-16">{nav.find.label}</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid w-80 gap-1 p-2">
              {nav.find.items.map((item) => (
                <RichLink key={item.href} link={item} icon={item.icon} />
              ))}
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <TopLink link={nav.howItWorks} className="hidden lg:block" />
        <TopLink link={nav.safety} className="hidden lg:block" />
      </NavigationMenuList>
    </NavigationMenu>
  )
}
