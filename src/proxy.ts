import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/admin")) {
    // Rafraîchit la session Supabase ; l'autorisation est vérifiée dans chaque page et action.
    let response = NextResponse.next({ request });
    const { SUPABASE_URL: url, SUPABASE_PUBLISHABLE_KEY: key } = process.env;
    if (url && key) {
      const db = createServerClient(url, key, {
        cookies: {
          getAll: () => request.cookies.getAll(),
          setAll: (list) => {
            list.forEach(({ name, value }) => request.cookies.set(name, value));
            response = NextResponse.next({ request });
            list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
          },
        },
      });
      await db.auth.getUser();
    }
    return response;
  }

  if (pathname === "/fr" || pathname.startsWith("/fr/")) {
    return NextResponse.redirect(new URL(pathname.slice(3) || "/", request.url), 308);
  }
  if (pathname === "/en" || pathname.startsWith("/en/")) return NextResponse.next();
  return NextResponse.rewrite(new URL(`/fr${pathname === "/" ? "" : pathname}`, request.url));
}

export const config = { matcher: ["/((?!api|_next|og|.*\\..*).*)"] };
