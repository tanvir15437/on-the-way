import { NextResponse, type NextRequest } from "next/server"
import { defaultLocale, hasLocale, localeCookie } from "@/i18n/config"

// Every page lives under /bn or /en. A URL without a locale is sent to the
// visitor's last chosen language (cookie), otherwise to Bangla.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const first = pathname.split("/")[1] ?? ""
  if (hasLocale(first)) return

  const saved = request.cookies.get(localeCookie)?.value ?? ""
  const locale = hasLocale(saved) ? saved : defaultLocale
  request.nextUrl.pathname = `/${locale}${pathname === "/" ? "" : pathname}`
  return NextResponse.redirect(request.nextUrl)
}

export const config = {
  // Skip Next internals, API routes and any file with an extension.
  matcher: ["/((?!_next|api|.*\\..*).*)"],
}
