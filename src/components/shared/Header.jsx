import Link from "next/link";
import Navbar from "./Navbar";
import ThemeToggle from "./Theme";
import AccountMenu from "../account/AccountMenu";
import TodayDate from "./TodayDate";

export default function Header() {
  return (
    <>
      <header className="hidden border-b border-line md:block">
        <div className="wrap grid grid-cols-[1fr_auto_1fr] items-center gap-6 py-5">
          <TodayDate />
          <Link href="/" className="font-masthead text-[clamp(2.75rem,5.2vw,4.25rem)] leading-none">The Dragon News</Link>
          <div className="flex items-center justify-end gap-1">
            <ThemeToggle />
            <AccountMenu />
          </div>
        </div>
      </header>
      <Navbar />
    </>
  );
}
