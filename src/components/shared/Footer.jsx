import Link from "next/link";
import { SECTIONS } from "@/data/sections";
import NewsletterForm from "./NewsletterForm";
import { SITE } from "@/lib/site";

const COMPANY = [["About us", "/about-us"], ["Careers", "/career"], ["Live coverage", "/live"], ["Saved stories", "/saved"], ["Search", "/search"]];

export default function Footer() {
  return (
    <footer className="mt-20 bg-band text-white">
      <div className="wrap grid gap-10 border-b border-white/15 py-14 md:grid-cols-2 md:items-center md:gap-16">
        <div>
          <h2 className="headline text-3xl md:text-4xl">The day’s news, in one short email</h2>
          <p className="mt-3 max-w-md text-white/75">Join the list for a morning summary from our editors.</p>
        </div>
        <NewsletterForm />
      </div>
      <div className="wrap grid gap-10 py-12 md:grid-cols-[2fr_2fr_1fr]">
        <div>
          <Link href="/" className="font-masthead text-4xl">{SITE.name}</Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/70">Independent reporting since 1826.</p>
        </div>
        <nav aria-label="Sections">
          <ul className="grid grid-cols-2">
            {SECTIONS.map((s) => <li key={s.slug}><Link href={`/category/${s.slug}`} className="inline-block py-1.5 hover:underline">{s.name}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label={SITE.name}>
          <ul className="grid grid-cols-2 md:grid-cols-1">
            {COMPANY.map(([label, href]) => <li key={href}><Link href={href} prefetch={href === "/career" ? false : undefined} className="inline-block py-1.5 hover:underline">{label}</Link></li>)}
          </ul>
        </nav>
      </div>
      <div className="wrap space-y-1 border-t border-white/15 py-6 text-sm text-white/65">
        <p>Demonstration edition. Stories, bylines and figures are sample content. Photographs from Unsplash.</p>
        <p>© 2026 {SITE.name}</p>
      </div>
    </footer>
  );
}
