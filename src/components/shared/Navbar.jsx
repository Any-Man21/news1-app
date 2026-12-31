"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LuMenu, LuSearch, LuX } from "react-icons/lu";
import { SECTIONS } from "@/data/sections";
import NavLink from "./NavLink";
import SearchDialog from "./SearchDialog";
import ThemeToggle, { ThemeChoice } from "./Theme";
import { SITE } from "@/lib/site";

export default function Navbar() {
  const [stuck, setStuck] = useState(false);
  const sentinel = useRef(null);
  const menu = useRef(null);
  const search = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setStuck(!entry.isIntersecting));
    observer.observe(sentinel.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    menu.current?.close();
    search.current?.close();
  }, [pathname]);

  useEffect(() => {
    const open = () => {
      if (!search.current?.open) search.current?.showModal();
    };
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("dragon:search", open);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("dragon:search", open);
    };
  }, []);

  return (
    <>
      <div ref={sentinel} aria-hidden className="h-px -mb-px" />
      <nav aria-label="Main" className="sticky top-0 z-40 border-b border-line bg-paper">
        <div className="wrap flex h-14 items-center gap-1 md:h-13">
          <button type="button" className="icon-btn -ml-3" aria-label="Open menu" onClick={() => menu.current.showModal()}>
            <LuMenu aria-hidden />
          </button>
          <Link href="/" className="mx-auto font-masthead text-[clamp(1rem,5.4vw,1.5rem)] leading-none md:hidden">{SITE.name}</Link>
          <Link
            href="/"
            tabIndex={stuck ? 0 : -1}
            aria-hidden={!stuck}
            className={`hidden overflow-hidden whitespace-nowrap font-masthead text-2xl leading-none transition-[max-width,opacity,margin] duration-500 ease-out-quint md:block ${stuck ? "mr-4 max-w-64 opacity-100" : "max-w-0 opacity-0"}`}
          >
            {SITE.name}
          </Link>
          <ul className="no-scrollbar hidden flex-1 items-center gap-5 overflow-x-auto text-[0.9375rem] font-semibold md:flex lg:gap-6">
            {SECTIONS.map((s) => (
              <li key={s.slug} className="shrink-0">
                <NavLink href={`/category/${s.slug}`} className="link-underline py-1">{s.name}</NavLink>
              </li>
            ))}
          </ul>
          <Link href="/live" className="hidden items-center gap-2 px-3 text-[0.9375rem] font-semibold text-brand md:flex">
            <span className="live-dot size-2 rounded-full bg-current" /> Live
          </Link>
          <ThemeToggle />
          <button type="button" className="icon-btn -mr-3 md:mr-0" aria-label="Search the news" onClick={() => search.current.showModal()}>
            <LuSearch aria-hidden />
          </button>
        </div>
      </nav>

      <dialog
        ref={menu}
        aria-label="Menu"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="sheet from-left m-0 h-dvh max-h-none w-[min(24rem,88vw)] max-w-none overflow-y-auto bg-paper"
      >
        <div className="p-5">
          <div className="mb-5 flex items-center justify-between">
            <span className="font-masthead text-[clamp(1.125rem,6vw,1.5rem)]">{SITE.name}</span>
            <button type="button" className="icon-btn -mr-3" aria-label="Close menu" onClick={() => menu.current.close()}>
              <LuX aria-hidden />
            </button>
          </div>
          <ul className="border-t border-line">
            {SECTIONS.map((s) => (
              <li key={s.slug} className="border-b border-line">
                <NavLink href={`/category/${s.slug}`} className="block py-3 font-serif text-xl font-semibold hover:text-brand">{s.name}</NavLink>
              </li>
            ))}
          </ul>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 font-medium">
            {[["Live coverage", "/live"], ["Saved stories", "/saved"], ["Search", "/search"], ["About us", "/about-us"], ["Careers", "/career"], ["Sign in", "/login"]].map(([label, href]) => (
              <li key={href}><Link href={href} prefetch={href === "/career" ? false : undefined} className="block py-2.5 hover:text-brand">{label}</Link></li>
            ))}
          </ul>
          <div className="mt-4 border-t border-line pt-4"><ThemeChoice /></div>
        </div>
      </dialog>
      <SearchDialog ref={search} />
    </>
  );
}
