import { NextResponse } from "next/server";
import { auth } from "./lib/auth";

export async function proxy(request) {
  const { pathname } = request.nextUrl;

  // Articles are for signed-in readers. Set OPEN_ARTICLES=true to let anyone
  // read them, for example while showing the site to a client.
  if (process.env.OPEN_ARTICLES === "true" && pathname.startsWith("/news/")) {
    return NextResponse.next();
  }

  const session = await auth.api.getSession({ headers: request.headers });
  if (session?.user?.email) return NextResponse.next();

  const url = new URL("/register", request.url);
  url.searchParams.set("next", pathname);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/career", "/news/:path*"],
};
