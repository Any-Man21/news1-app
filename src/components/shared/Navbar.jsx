"use client";
import Image from "next/image";
import Link from "next/link";
import userAvatar from "@/assets/user.png";
import React from "react";
import NavLink from "./NavLink";
import { authClient } from "@/lib/auth-client";

const Navbar = () => {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  return (
    /* 1. Removed large top margins (mt-4) to fix the mobile gap.
       2. Added z-50 to ensure it stays above the background texture.
    */
    <nav className="relative z-50 flex flex-col md:flex-row justify-between items-center container mx-auto py-4 px-4 md:px-6">
      {/* Navigation Links */}
      <ul className="flex flex-wrap justify-center items-center gap-6 text-[#b51212] font-mono text-xs uppercase tracking-widest">
        <li>
          <NavLink href={"/"}>Home</NavLink>
        </li>
        <li>
          <NavLink href={"/about-us"}>About</NavLink>
        </li>
        <li>
          <NavLink href={"/career"}>Career</NavLink>
        </li>
      </ul>

      <div className="mt-4 md:mt-0">
        {isPending ? (
          <span className="loading loading-dots loading-sm opacity-50"></span>
        ) : user ? (
          <div className="flex items-center gap-3">
            <h2 className="font-mono text-[10px] uppercase opacity-70">
              {user?.name}
            </h2>
            <Image
              src={user?.image || userAvatar}
              width={32}
              height={32}
              alt="User"
              className="rounded-full border border-[#b51212]/30 h-8 w-8 object-cover"
            />
            <button
              type="button"
              className="btn btn-xs md:btn-sm rounded-none bg-[#b51212] hover:bg-red-700 text-white border-none uppercase text-[10px]"
              onClick={async () => await authClient.signOut()}
            >
              Logout
            </button>
          </div>
        ) : (
          /* FIXED: Removed the <button> wrapper. 
             In Next.js, use Link directly and style it like a button. 
             This makes it 100% responsive to mobile taps.
          */
          <Link
            href="/login"
            className="btn btn-sm md:btn-md rounded-none bg-[#b51212] hover:bg-red-700 text-white border-none px-6 font-serif font-black uppercase tracking-widest"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
