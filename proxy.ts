import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale, LOCALE_COOKIE, locales, type Locale } from "./i18n/config";
import { ADMIN_COOKIE, COLLEGE_COOKIE, readSession } from "./lib/session-token";

/** Saved choice first, then the browser's top language, then English. */
function pickLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (hasLocale(saved)) return saved;
  const top = request.headers.get("accept-language")?.split(",")[0]?.trim().slice(0, 2).toLowerCase();
  return hasLocale(top) ? top : defaultLocale;
}

/**
 * Sends any path without a language prefix to the same path under /en or /hi, and sends signed-out
 * visitors of the admin and college portals to their login page. Route handlers check the session
 * again themselves; this only spares people a broken page.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const lang = locales.find((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));

  if (!lang) {
    const url = request.nextUrl.clone();
    url.pathname = `/${pickLocale(request)}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
  }

  const rest = pathname.slice(lang.length + 1);
  for (const [area, cookie, role] of [
    ["/admin", ADMIN_COOKIE, "admin"],
    ["/college", COLLEGE_COOKIE, "college"],
  ] as const) {
    if (rest !== area && !rest.startsWith(`${area}/`)) continue;
    if (rest === `${area}/login`) return;
    if (!(await readSession(request.cookies.get(cookie)?.value, role))) {
      const url = request.nextUrl.clone();
      url.pathname = `/${lang}${area}/login`;
      url.search = "";
      return NextResponse.redirect(url);
    }
  }
}

export const config = {
  // Skip Next internals, API routes and any file with an extension (images, logos, favicon…).
  matcher: ["/((?!_next|api/|api$|.*\\..*).*)"],
};
