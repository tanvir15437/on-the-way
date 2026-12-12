"use client"

import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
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
      <label htmlFor="phone" className="text-16 font-medium text-ink">
        {t.phone}
      </label>
      {/* +88 sits inside the same rounded field, so it reads as one control */}
      <div className="flex h-12 items-center rounded-card border border-input bg-white transition-[border-color,box-shadow] focus-within:border-ink focus-within:ring-3 focus-within:ring-ink/10 has-aria-invalid:border-danger has-aria-invalid:ring-danger/10">
        <span className="flex h-full items-center border-r border-line pr-3 pl-4 text-16 font-medium text-body">+88</span>
        <input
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
          className="h-full min-w-0 flex-1 rounded-r-card bg-transparent px-3 text-16 text-ink outline-none placeholder:text-body/60"
        />
      </div>
      {error ? <FieldError id="phone-error">{error}</FieldError> : <p id="phone-hint" className="text-14 text-body">{t.phoneHint}</p>}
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
      <label htmlFor="code" className="text-16 font-medium text-ink">
        {t.code}
      </label>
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
        {/* six separate rounded boxes, same stroke and focus ring as the other fields */}
        <InputOTPGroup className="w-full gap-2">
          {Array.from({ length: 6 }, (_, i) => (
            <InputOTPSlot
              key={i}
              index={i}
              aria-invalid={!!error || undefined}
              className="h-14 flex-1 rounded-card border bg-white text-20 text-ink first:rounded-card last:rounded-card data-[active=true]:border-ink data-[active=true]:ring-ink/10 aria-invalid:border-danger"
            />
          ))}
        </InputOTPGroup>
      </InputOTP>
      <FieldError id="code-error">{error}</FieldError>
    </div>
  )
}
