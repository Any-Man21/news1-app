"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({ href, children, className = "", activeClass = "text-brand" }) {
  const active = usePathname() === href;
  return (
    <Link href={href} aria-current={active ? "page" : undefined} className={`${className} ${active ? activeClass : ""}`}>
      {children}
    </Link>
  );
}
