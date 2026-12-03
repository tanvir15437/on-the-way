"use client"

import { Input } from "@/components/ui/input"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { Label } from "@/components/ui/label"
import type { Dictionary } from "@/i18n/dictionaries"

export type AuthText = Dictionary["auth"]

/** Bangla digits → Latin, spaces/dashes removed. "০১৭১১-..." → "01711..." */
export function normalizePhone(value: string) {
  return value.replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d))).replace(/[\s-]/g, "")
}

/** Bangladeshi mobile: 01 + operator digit 3–9 + 8 digits. */
export const isValidPhone = (value: string) => /^01[3-9]\d{8}$/.test(normalizePhone(value))

export function FieldError({ id, children }: { id: string; children?: string }) {
  if (!children) return null
  return (
    <p id={id} role="alert" className="text-14 text-danger">
      {children}
    </p>
  )
}

export function PhoneField({
  t,
  value,
  onChange,
  error,
}: {
  t: AuthText
  value: string
  onChange: (v: string) => void
  error?: string
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor="phone">{t.phone}</Label>
      <div className="flex">
        <span className="inline-flex h-12 items-center rounded-l-lg border border-r-0 border-input bg-surface px-3 text-16 text-muted-foreground">
          +88
        </span>
        <Input
          id="phone"
          name="phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder={t.phonePlaceholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!error || undefined}
          aria-describedby={error ? "phone-error" : "phone-hint"}
          className="h-12 rounded-l-none bg-card"
        />
      </div>
      {error ? <FieldError id="phone-error">{error}</FieldError> : <p id="phone-hint" className="text-14 text-muted-foreground">{t.phoneHint}</p>}
    </div>
  )
}

export function CodeField({
  t,
  value,
  onChange,
  error,
}: {
  t: AuthText
  value: string
  onChange: (v: string) => void
  error?: string
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor="code">{t.code}</Label>
      <InputOTP
        id="code"
        maxLength={6}
        value={value}
        onChange={onChange}
        autoComplete="one-time-code"
        inputMode="numeric"
        pattern="^[0-9]+$"
        aria-invalid={!!error || undefined}
        aria-describedby={error ? "code-error" : undefined}
        autoFocus
      >
        <InputOTPGroup className="w-full">
          {Array.from({ length: 6 }, (_, i) => (
            <InputOTPSlot key={i} index={i} className="h-12 flex-1" aria-invalid={!!error || undefined} />
          ))}
        </InputOTPGroup>
      </InputOTP>
      <FieldError id="code-error">{error}</FieldError>
    </div>
  )
}
