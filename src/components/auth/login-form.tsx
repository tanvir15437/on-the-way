"use client"

import { useState } from "react"
import Link from "next/link"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { CodeField, isValidPhone, normalizePhone, PhoneField, type AuthText } from "./fields"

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
      <h1 className="type-h2">{step === "phone" ? t.loginTitle : t.codeTitle}</h1>
      <p className="mt-2 text-muted-foreground">
        {step === "phone" ? t.loginSubtitle : t.codeSent.replace("{phone}", normalizePhone(phone))}
      </p>

      {step === "phone" ? (
        <form onSubmit={submitPhone} noValidate className="mt-8 grid gap-6">
          <PhoneField t={t} value={phone} onChange={setPhone} error={error} />
          <Button type="submit" size="lg" className="w-full">
            {t.sendCode}
          </Button>
        </form>
      ) : (
        <form onSubmit={submitCode} noValidate className="mt-8 grid gap-6">
          <CodeField t={t} value={code} onChange={setCode} error={error} />
          <Button type="submit" size="lg" className="w-full">
            {t.verify}
          </Button>
          <div className="flex justify-between gap-4 text-14">
            <button
              type="button"
              onClick={() => {
                setStep("phone")
                setCode("")
                setError(undefined)
              }}
              className="min-h-tap font-medium text-muted-foreground hover:text-foreground"
            >
              {t.changeNumber}
            </button>
            <button type="button" onClick={() => toast(t.demo)} className="min-h-tap font-medium text-primary">
              {t.resend}
            </button>
          </div>
        </form>
      )}

      <p className="mt-8 border-t pt-6 text-center text-14 text-muted-foreground">
        {t.noAccount}{" "}
        <Link href={registerHref} className="font-semibold text-foreground underline underline-offset-4">
          {t.createAccount}
        </Link>
      </p>
    </div>
  )
}
