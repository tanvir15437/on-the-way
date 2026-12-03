"use client"

import { useState } from "react"
import Link from "next/link"
import { Check, Fingerprint, Hourglass, ScanFace } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { navIcons, serviceKeys, type ServiceKey } from "@/components/site/nav-icons"
import type { Dictionary } from "@/i18n/dictionaries"
import { cn } from "@/lib/utils"
import { CodeField, FieldError, isValidPhone, normalizePhone, PhoneField, type AuthText } from "./fields"

type Step = 0 | 1 | 2 | 3

/** Splits "I agree to the {terms} and {privacy}." around the two links. */
function AgreeText({ text, terms, privacy }: { text: string; terms: React.ReactNode; privacy: React.ReactNode }) {
  const parts = text.split(/(\{terms\}|\{privacy\})/)
  return (
    <>
      {parts.map((p, i) => (p === "{terms}" ? <span key={i}>{terms}</span> : p === "{privacy}" ? <span key={i}>{privacy}</span> : p))}
    </>
  )
}

/**
 * Details → phone code → interests → next steps (NID + face).
 * UI only until the auth API is connected.
 */
export function RegisterForm({
  t,
  services,
  links,
}: {
  t: AuthText
  services: Dictionary["nav"]["serviceItems"]
  links: { login: string; terms: string; privacy: string }
}) {
  const [step, setStep] = useState<Step>(0)
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [code, setCode] = useState("")
  const [interests, setInterests] = useState<ServiceKey[]>([])
  const [agree, setAgree] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  function next(e: React.FormEvent) {
    e.preventDefault()
    const errs: Record<string, string> = {}
    if (step === 0) {
      if (!name.trim()) errs.name = t.errors.name
      if (!isValidPhone(phone)) errs.phone = t.errors.phone
      if (!agree) errs.agree = t.errors.agree
    }
    if (step === 1 && code.length !== 6) errs.code = t.errors.code
    setErrors(errs)
    if (Object.keys(errs).length) return
    if (step === 2) toast(t.demo)
    setStep((s) => (s + 1) as Step)
  }

  const total = t.steps.length

  if (step === 3)
    return (
      <div>
        <span className="flex size-12 items-center justify-center rounded-lg bg-success-soft text-success">
          <Check aria-hidden className="size-6" />
        </span>
        <h1 className="mt-6 type-h2">{t.doneTitle}</h1>
        <p className="mt-2 text-muted-foreground">{t.doneDesc}</p>
        <ol className="mt-8 grid gap-2">
          {t.doneSteps.map((s, i) => {
            const Icon = [Fingerprint, ScanFace, Hourglass][i]
            return (
              <li key={s} className="flex items-center gap-3 rounded-lg border p-3">
                <span className="flex size-9 items-center justify-center rounded-md bg-surface">
                  <Icon aria-hidden className="size-4" />
                </span>
                {s}
              </li>
            )
          })}
        </ol>
        <Button size="lg" className="mt-8 w-full" onClick={() => toast(t.demo)}>
          {t.startVerification}
        </Button>
      </div>
    )

  return (
    <div>
      {/* progress */}
      <p className="text-14 font-medium text-muted-foreground">
        {t.stepOf.replace("{n}", String(step + 1)).replace("{total}", String(total))} · {t.steps[step]}
      </p>
      <div aria-hidden className="mt-3 grid grid-cols-3 gap-1.5">
        {t.steps.map((s, i) => (
          <span key={s} className={cn("h-1 rounded-full", i <= step ? "bg-foreground" : "bg-foreground/10")} />
        ))}
      </div>

      <h1 className="mt-8 type-h2">{step === 0 ? t.registerTitle : step === 1 ? t.codeTitle : t.interestsTitle}</h1>
      <p className="mt-2 text-muted-foreground">
        {step === 0 ? t.registerSubtitle : step === 1 ? t.codeSent.replace("{phone}", normalizePhone(phone)) : t.interestsHint}
      </p>

      <form onSubmit={next} noValidate className="mt-8 grid gap-6">
        {step === 0 && (
          <>
            <div className="grid gap-2">
              <Label htmlFor="first-name">{t.firstName}</Label>
              <Input
                id="first-name"
                autoComplete="given-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={!!errors.name || undefined}
                aria-describedby={errors.name ? "name-error" : "name-hint"}
                className="h-12 bg-card"
              />
              {errors.name ? (
                <FieldError id="name-error">{errors.name}</FieldError>
              ) : (
                <p id="name-hint" className="text-14 text-muted-foreground">
                  {t.firstNameHint}
                </p>
              )}
            </div>
            <PhoneField t={t} value={phone} onChange={setPhone} error={errors.phone} />
            <div className="grid gap-2">
              <label className="flex min-h-tap cursor-pointer items-start gap-3 text-14">
                <input
                  type="checkbox"
                  checked={agree}
                  onChange={(e) => setAgree(e.target.checked)}
                  aria-invalid={!!errors.agree || undefined}
                  aria-describedby={errors.agree ? "agree-error" : undefined}
                  className="mt-0.5 size-5 shrink-0 accent-primary"
                />
                <span>
                  <AgreeText
                    text={t.agree}
                    terms={<Link href={links.terms} className="font-medium underline underline-offset-4">{t.terms}</Link>}
                    privacy={<Link href={links.privacy} className="font-medium underline underline-offset-4">{t.privacy}</Link>}
                  />
                </span>
              </label>
              <FieldError id="agree-error">{errors.agree}</FieldError>
            </div>
          </>
        )}

        {step === 1 && <CodeField t={t} value={code} onChange={setCode} error={errors.code} />}

        {step === 2 && (
          <fieldset className="grid gap-2 sm:grid-cols-2">
            <legend className="sr-only">{t.interestsTitle}</legend>
            {serviceKeys.map((key) => {
              const Icon = navIcons[key]
              const checked = interests.includes(key)
              return (
                <label
                  key={key}
                  className={cn(
                    "flex min-h-tap cursor-pointer flex-col gap-3 rounded-lg border p-4 transition-colors has-focus-visible:ring-3 has-focus-visible:ring-ring/50",
                    checked ? "bg-surface" : "hover:bg-surface/60",
                  )}
                >
                  <span className="flex items-center justify-between">
                    <span className="flex size-9 items-center justify-center rounded-md bg-surface">
                      <Icon aria-hidden className="size-4" />
                    </span>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => setInterests((v) => (checked ? v.filter((k) => k !== key) : [...v, key]))}
                      className="size-5 accent-primary"
                    />
                  </span>
                  <span>
                    <span className="block font-semibold">{services[key].title}</span>
                    <span className="block text-14 text-muted-foreground">{services[key].desc}</span>
                  </span>
                </label>
              )
            })}
          </fieldset>
        )}

        <div className="flex gap-3">
          {step > 0 && (
            <Button type="button" variant="outline" size="lg" onClick={() => setStep((s) => (s - 1) as Step)}>
              {t.back}
            </Button>
          )}
          <Button type="submit" size="lg" className="flex-1">
            {step === 0 ? t.continue : step === 1 ? t.verifyPhone : t.finish}
          </Button>
        </div>
      </form>

      <p className="mt-8 border-t pt-6 text-center text-14 text-muted-foreground">
        {t.haveAccount}{" "}
        <Link href={links.login} className="font-semibold text-foreground underline underline-offset-4">
          {t.login}
        </Link>
      </p>
    </div>
  )
}
