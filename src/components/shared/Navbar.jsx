import Image from "next/image";
import Link from "next/link";
import user from "@/assets/user.png";

import React from "react";
import NavLink from "./NavLink";

const Navbar = () => {
  return (
    <div className="flex flex-col md:flex-row justify-between container mx-auto py-3 md:py-4 mt-4 md:mt-6 px-4 md:px-6 text-center">
      <ul className="flex flex-wrap justify-center items-center gap-4 md:gap-6 text-pink-500 mx-auto md:mx-0">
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
      <div className="flex items-center gap-2 mt-4 md:mt-0 justify-center md:justify-end">
        <Image src={user} alt="User" className="rounded-full w-6 h-6 md:w-8 md:h-8" />
        <button className="btn bg-pink-600 rounded-md text-xs md:text-sm px-3 md:px-4 py-1.5 md:py-2">
          <Link href={"/login"}>Login</Link>
        </button>
      </div>
    </div>
  );
};

export default Navbar;
