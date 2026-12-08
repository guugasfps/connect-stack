import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const handleI18nRouting = createMiddleware(routing);

function copyPublicHeaders(from: Response, to: NextResponse) {
  const link = from.headers.get("link");
  if (link) {
    to.headers.set("link", link);
  }

  const setCookies =
    typeof from.headers.getSetCookie === "function"
      ? from.headers.getSetCookie()
      : [];

  if (setCookies.length > 0) {
    for (const cookie of setCookies) {
      to.headers.append("set-cookie", cookie);
    }
    return;
  }

  const single = from.headers.get("set-cookie");
  if (single) {
    to.headers.append("set-cookie", single);
  }
}

/**
 * next-intl (localePrefix: as-needed) rewrites `/` → `/pt`.
 * No Next.js 16, bind em `127.0.0.1` faz o rewrite absoluto nascer como
 * `http://localhost:...` enquanto o initUrl interno usa `127.0.0.1`,
 * virando 307 Location: `/` em loop.
 *
 * Recria o rewrite a partir da origin da request (mesmo host/porta)
 * e reaplicando os request headers que o next-intl definiu.
 */
export default function middleware(request: NextRequest) {
  const response = handleI18nRouting(request);
  const rewrite = response.headers.get("x-middleware-rewrite");
  if (!rewrite) {
    return response;
  }

  let rewriteUrl: URL;
  try {
    rewriteUrl = new URL(rewrite, request.url);
  } catch {
    return response;
  }

  const destination = new URL(request.url);
  destination.pathname = rewriteUrl.pathname;
  destination.search = rewriteUrl.search;
  destination.hash = rewriteUrl.hash;

  const requestHeaders = new Headers(request.headers);
  const overrideHeaders = response.headers.get("x-middleware-override-headers");
  if (overrideHeaders) {
    for (const name of overrideHeaders.split(",")) {
      const key = name.trim();
      if (!key) continue;
      const value = response.headers.get(`x-middleware-request-${key}`);
      if (value != null) {
        requestHeaders.set(key, value);
      }
    }
  }

  const next = NextResponse.rewrite(destination, {
    request: { headers: requestHeaders },
  });
  copyPublicHeaders(response, next);
  return next;
}

export const config = {
  matcher: ["/", "/(pt|en)/:path*", "/((?!_next|_vercel|.*\\..*).*)"],
};
