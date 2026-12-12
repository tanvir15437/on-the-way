"use client"

import { useState } from "react"
import Link from "next/link"
import { toast } from "sonner"
import { PillButton } from "@/components/site/kit"
import { CodeField, isValidPhone, normalizePhone, PhoneField, type AuthText } from "./fields"

/** Auth page title: display font, smaller than a section title because it sits in a narrow column. */
export const authTitle = "font-display text-32 leading-[1.1] font-semibold tracking-heading text-ink sm:text-40"
/** Full-width pill with the label left and the arrow right. */
export const authSubmit = "w-full justify-between"

/**
 * Phone → 6-digit code → in. UI only: there is no API call yet, so the last
 * step says so honestly instead of pretending to log in.
 */
export function LoginForm({ t, registerHref }: { t: AuthText; registerHref: string }) {
  const [step, setStep] = useState<"phone" | "code">("phone")
  const [phone, setPhone] = useState("")
  const [code, setCode] = useState("")
  const [error, setError] = useState<string>()

  function submitPhone(e: React.FormEvent) {
    e.preventDefault()
    if (!isValidPhone(phone)) return setError(t.errors.phone)
    setError(undefined)
    setStep("code")
  }

  function submitCode(e: React.FormEvent) {
    e.preventDefault()
    if (code.length !== 6) return setError(t.errors.code)
    setError(undefined)
    toast(t.demo)
  }

  return (
    <div>
      <h1 className={authTitle}>{step === "phone" ? t.loginTitle : t.codeTitle}</h1>
      <p className="mt-3 text-18 text-body">
        {step === "phone" ? t.loginSubtitle : t.codeSent.replace("{phone}", normalizePhone(phone))}
      </p>

      {step === "phone" ? (
        <form onSubmit={submitPhone} noValidate className="mt-8 grid gap-6">
          <PhoneField t={t} value={phone} onChange={setPhone} error={error} />
          <PillButton type="submit" className={authSubmit}>
            {t.sendCode}
          </PillButton>
        </form>
      ) : (
        <form onSubmit={submitCode} noValidate className="mt-8 grid gap-6">
          <CodeField t={t} value={code} onChange={setCode} error={error} />
          <PillButton type="submit" className={authSubmit}>
            {t.verify}
          </PillButton>
          <div className="flex justify-between gap-4 text-14">
            <button
              type="button"
              onClick={() => {
                setStep("phone")
                setCode("")
                setError(undefined)
              }}
              className="min-h-tap font-medium text-body hover:text-ink"
            >
              {t.changeNumber}
            </button>
            <button type="button" onClick={() => toast(t.demo)} className="min-h-tap font-semibold text-ink underline underline-offset-4">
              {t.resend}
            </button>
          </div>
        </form>
      )}

      <p className="mt-8 border-t border-line pt-6 text-center text-16 text-body">
        {t.noAccount}{" "}
        <Link href={registerHref} className="font-semibold text-ink underline underline-offset-4">
          {t.createAccount}
        </Link>
      </p>
    </div>
  )
}
