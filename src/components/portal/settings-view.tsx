"use client"

import { useState } from "react"
import Link from "next/link"
import { Laptop, Smartphone } from "lucide-react"
import { toast } from "sonner"
import { Panel } from "@/components/portal/stat-strip"
import { localeCookie, type Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"
import { cn } from "@/lib/utils"

type S = Dictionary["portal"]["settings"]
type Item = { key: string; label: string; desc: string; on: boolean }

/** On/off switch: a real button with role="switch", label and description tied to it. */
function SwitchRow({ item, onChange, saved }: { item: Item; onChange: (on: boolean) => void; saved: string }) {
  const id = `set-${item.key}`
  return (
    <li className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
      <div className="min-w-0">
        <p id={`${id}-label`} className="text-16 font-medium text-ink">
          {item.label}
        </p>
        <p id={`${id}-desc`} className="text-14 text-body">
          {item.desc}
        </p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={item.on}
        aria-labelledby={`${id}-label`}
        aria-describedby={`${id}-desc`}
        onClick={() => {
          onChange(!item.on)
          toast(saved)
        }}
        className={cn(
          "relative h-7 w-12 shrink-0 rounded-full transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ink/20",
          item.on ? "bg-ink" : "bg-line",
        )}
      >
        <span
          aria-hidden
          className={cn(
            "absolute top-1 left-1 size-5 rounded-full bg-white shadow-sm transition-transform duration-(--duration-base)",
            item.on && "translate-x-5",
          )}
        />
      </button>
    </li>
  )
}

function useSwitches(items: Item[]) {
  const [state, setState] = useState(items)
  const set = (key: string) => (on: boolean) => setState((all) => all.map((i) => (i.key === key ? { ...i, on } : i)))
  return [state, set] as const
}

const smallButton = "inline-flex h-10 shrink-0 items-center rounded-full border border-line px-4 text-14 font-medium text-ink transition-colors hover:bg-paper"

/**
 * Settings: account, notifications, privacy, signed-in devices and delete. Switches change on the page and show
 * a toast; nothing is stored until the API exists. Language links go to this page in the other language.
 */
export function SettingsView({ t, locale, languages }: { t: S; locale: Locale; languages: { locale: Locale; label: string; href: string }[] }) {
  const [notes, setNote] = useSwitches(t.notifications.items)
  const [privacy, setPrivacy] = useSwitches(t.privacy.items)
  const [devices, setDevices] = useState(t.security.devices)
  const demo = () => toast(t.demo)

  return (
    <div className="grid grid-cols-1 gap-6">
      <Panel title={t.account.title}>
        <dl className="grid divide-y divide-line">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
            <div>
              <dt className="text-14 text-body">{t.account.phone}</dt>
              <dd className="text-16 font-medium text-ink tabular-nums">{t.account.phoneValue}</dd>
            </div>
            <button type="button" onClick={demo} className={smallButton}>
              {t.account.change}
            </button>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 py-4">
            <div>
              <dt className="text-14 text-body">{t.account.email}</dt>
              <dd className="text-16 font-medium text-body">{t.account.emailValue}</dd>
            </div>
            <button type="button" onClick={demo} className={smallButton}>
              {t.account.add}
            </button>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
            <dt className="text-14 text-body">{t.account.language}</dt>
            <dd className="inline-flex gap-1 rounded-full bg-paper p-1">
              {languages.map((l) => (
                <Link
                  key={l.locale}
                  href={l.href}
                  lang={l.locale}
                  hrefLang={l.locale}
                  onClick={() => {
                    document.cookie = `${localeCookie}=${l.locale}; path=/; max-age=31536000; samesite=lax`
                  }}
                  aria-current={l.locale === locale ? "true" : undefined}
                  className={cn(
                    "inline-flex h-9 items-center rounded-full px-4 text-14 font-medium transition-colors",
                    l.locale === locale ? "bg-white text-ink shadow-[0_1px_2px_rgb(0_0_0/0.08)]" : "text-body hover:text-ink",
                  )}
                >
                  {l.label}
                </Link>
              ))}
            </dd>
          </div>
        </dl>
      </Panel>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <Panel title={t.notifications.title} caption={t.notifications.caption}>
          <ul className="grid divide-y divide-line">
            {notes.map((item) => (
              <SwitchRow key={item.key} item={item} onChange={setNote(item.key)} saved={t.saved} />
            ))}
          </ul>
        </Panel>
        <Panel title={t.privacy.title} caption={t.privacy.caption}>
          <ul className="grid divide-y divide-line">
            {privacy.map((item) => (
              <SwitchRow key={item.key} item={item} onChange={setPrivacy(item.key)} saved={t.saved} />
            ))}
          </ul>
        </Panel>
      </div>

      <Panel
        title={t.security.title}
        caption={t.security.caption}
        action={
          devices.length > 1 ? (
            <button type="button" onClick={() => (setDevices((d) => d.slice(0, 1)), demo())} className={cn(smallButton, "hidden sm:inline-flex")}>
              {t.security.logoutAll}
            </button>
          ) : undefined
        }
      >
        <ul className="grid divide-y divide-line">
          {devices.map((d, i) => {
            const Icon = d.kind === "phone" ? Smartphone : Laptop
            return (
              <li key={d.name} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-paper text-ink">
                  <Icon aria-hidden className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-2 text-16 font-medium text-ink">
                    {d.name}
                    {i === 0 && <span className="rounded-full bg-success-soft px-2 py-0.5 text-12 font-medium text-success">{t.security.current}</span>}
                  </p>
                  <p className="text-14 text-body">
                    {d.where} · {d.at}
                  </p>
                </div>
                {i > 0 && (
                  <button type="button" onClick={() => setDevices((all) => all.filter((x) => x.name !== d.name))} className={smallButton}>
                    {t.security.logout}
                  </button>
                )}
              </li>
            )
          })}
        </ul>
      </Panel>

      <section className="flex flex-wrap items-center justify-between gap-4 rounded-tile border border-danger/25 p-5 sm:p-6">
        <div className="min-w-0 basis-80">
          <h2 className="font-sans text-20 font-semibold tracking-heading text-ink">{t.danger.title}</h2>
          <p className="mt-0.5 text-14 text-body">{t.danger.desc}</p>
        </div>
        <button type="button" onClick={demo} className="inline-flex h-11 items-center rounded-full border border-danger/40 px-5 text-16 font-medium text-danger transition-colors hover:bg-danger-soft">
          {t.danger.action}
        </button>
      </section>
    </div>
  )
}
