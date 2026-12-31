"use client";

import { LuBookmark, LuHouse, LuRadio, LuSearch, LuUser } from "react-icons/lu";
import NavLink from "./NavLink";

const tab = "flex h-14 flex-1 flex-col items-center justify-center gap-0.5 text-xs font-semibold text-muted";

export default function MobileTabs() {
  return (
    <nav aria-label="Quick links" className="sticky bottom-0 z-40 flex border-t border-line bg-paper pb-[env(safe-area-inset-bottom)] md:hidden">
      <NavLink href="/" className={tab} activeClass="!text-brand"><LuHouse className="text-xl" aria-hidden />Home</NavLink>
      <NavLink href="/live" className={tab} activeClass="!text-brand"><LuRadio className="text-xl" aria-hidden />Live</NavLink>
      <button type="button" className={tab} onClick={() => window.dispatchEvent(new Event("dragon:search"))}><LuSearch className="text-xl" aria-hidden />Search</button>
      <NavLink href="/saved" className={tab} activeClass="!text-brand"><LuBookmark className="text-xl" aria-hidden />Saved</NavLink>
      <NavLink href="/login" className={tab} activeClass="!text-brand"><LuUser className="text-xl" aria-hidden />Account</NavLink>
    </nav>
  );
}
