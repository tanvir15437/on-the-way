"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { navIcons } from "./nav-icons"
import type { NavData, NavLink } from "./nav-types"

function MenuLink({ link, className }: { link: NavLink; className?: string }) {
  return (
    <SheetClose asChild>
      <Link
        href={link.href}
        className={cn("flex min-h-tap items-center rounded-lg px-3 text-16 font-medium hover:bg-muted", className)}
      >
        {link.label}
      </Link>
    </SheetClose>
  )
}

function GroupLabel({ children }: { children: React.ReactNode }) {
  return <p className="px-3 pt-4 pb-1 text-12 font-semibold text-muted-foreground">{children}</p>
}

/** Mobile + tablet menu (below 1024px). Full width on phones. */
export function MobileMenu({ nav, languageSwitch }: { nav: NavData; languageSwitch: React.ReactNode }) {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={nav.menu} className="rounded-full lg:hidden">
          <Menu aria-hidden className="size-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" showCloseButton={false} className="w-full gap-0 overflow-y-auto p-0 sm:max-w-sm">
        <div className="sticky top-0 z-10 flex h-14 items-center justify-between border-b bg-popover px-4">
          <SheetTitle className="text-16 font-semibold">{nav.brand}</SheetTitle>
          <SheetClose asChild>
            <Button variant="ghost" size="icon" aria-label={nav.closeMenu}>
              <X aria-hidden className="size-6" />
            </Button>
          </SheetClose>
        </div>

        <div className="p-4">
          <SheetClose asChild>
            <Button asChild size="lg" className="w-full rounded-full bg-ink text-white hover:bg-ink/90">
              <Link href={nav.cta.href}>{nav.cta.label}</Link>
            </Button>
          </SheetClose>
        </div>

        <nav aria-label={nav.label} className="px-1 pb-4">
          <GroupLabel>{nav.services.label}</GroupLabel>
          <ul>
            {nav.services.items.map((item) => {
              const Icon = navIcons[item.icon]
              return (
                <li key={item.href}>
                  <SheetClose asChild>
                    <Link href={item.href} className="flex min-h-tap items-center gap-3 rounded-lg px-3 py-2 hover:bg-muted">
                      <Icon aria-hidden className="size-5 text-primary" />
                      <span>
                        <span className="block text-16 font-medium">{item.label}</span>
                        <span className="block text-14 text-muted-foreground">{item.desc}</span>
                      </span>
                    </Link>
                  </SheetClose>
                </li>
              )
            })}
          </ul>

          <GroupLabel>{nav.find.label}</GroupLabel>
          <ul>
            {nav.find.items.map((item) => {
              const Icon = navIcons[item.icon]
              return (
                <li key={item.href}>
                  <SheetClose asChild>
                    <Link href={item.href} className="flex min-h-tap items-center gap-3 rounded-lg px-3 hover:bg-muted">
                      <Icon aria-hidden className="size-5 text-primary" />
                      <span className="text-16 font-medium">{item.label}</span>
                    </Link>
                  </SheetClose>
                </li>
              )
            })}
          </ul>

          <div className="my-3 border-t" />
          {[nav.howItWorks, nav.safety, nav.fees, nav.faq, nav.about, nav.contact].map((l) => (
            <MenuLink key={l.href} link={l} />
          ))}

          <div className="mx-3 mt-4 rounded-xl bg-surface p-3">
            <p className="text-14 font-semibold">{nav.earnLabel}</p>
            <div className="mt-1 flex flex-wrap gap-x-4">
              <MenuLink link={nav.becomeWorker} className="px-0 text-primary" />
              <MenuLink link={nav.becomeTraveller} className="px-0 text-primary" />
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 px-3">
            <SheetClose asChild>
              <Button asChild variant="outline" className="flex-1">
                <Link href={nav.login.href}>{nav.login.label}</Link>
              </Button>
            </SheetClose>
            <SheetClose asChild>
              <Button asChild variant="secondary" className="flex-1">
                <Link href={nav.register.href}>{nav.register.label}</Link>
              </Button>
            </SheetClose>
          </div>
          <div className="mt-2 px-1">{languageSwitch}</div>
        </nav>
      </SheetContent>
    </Sheet>
  )
}
