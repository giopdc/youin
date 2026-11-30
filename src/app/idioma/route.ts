import { NextResponse, type NextRequest } from "next/server";
import { isLocale, LOCALE_COOKIE } from "@/i18n/locale";
import { safeNext } from "@/lib/nav";

// Cambia el idioma (ES / EN) y vuelve a la misma página.
export async function GET(req: NextRequest) {
  const l = req.nextUrl.searchParams.get("l");
  const next = safeNext(req.nextUrl.searchParams.get("next"), "/");
  const res = NextResponse.redirect(new URL(next, req.url));
  if (isLocale(l)) res.cookies.set(LOCALE_COOKIE, l, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  return res;
}
