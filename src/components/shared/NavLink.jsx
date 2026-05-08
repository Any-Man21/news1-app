"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const NavLink = ({ children, className, href }) => {
  const pathname = usePathname();

  const isActive = href === pathname;
  return (
    <Link
      href={href}
      className={`hover:text-pink-900 ${isActive ? "border-b-2 border-b-pink-600" : ""}`}
    >
      {children}
    </Link>
  );
};

export default NavLink;
