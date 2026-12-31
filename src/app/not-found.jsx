import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="wrap flex min-h-dvh flex-col justify-center py-16">
      <Link href="/" className="font-masthead text-3xl">{SITE.name}</Link>
      <h1 className="headline mt-10 max-w-3xl text-5xl md:text-7xl">This page is not in today’s edition</h1>
      <p className="mt-5 max-w-xl text-lg text-muted">The link may be old or mistyped. The front page is a good place to start again.</p>
      <div className="mt-8 flex flex-wrap gap-3"><Link href="/" className="btn">Go to the front page</Link><Link href="/search" className="btn-quiet">Search the news</Link></div>
    </main>
  );
}
