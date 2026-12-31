import Image from "next/image";
import Link from "next/link";
import ThemeToggle from "@/components/shared/Theme";
import { getStory } from "@/lib/news";
import { SITE } from "@/lib/site";

export default function AuthShell({ children }) {
  const story = getStory("london-river-crossings");
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="flex flex-col px-5 py-5 md:px-12">
        <header className="flex items-center justify-between">
          <Link href="/" className="font-masthead text-3xl">{SITE.name}</Link>
          <ThemeToggle />
        </header>
        <main className="mx-auto my-auto w-full max-w-md py-10">{children}</main>
      </div>
      <div className="lead-image sticky top-0 hidden h-dvh overflow-hidden bg-band lg:block">
        <Image src={story.image} alt="" fill loading="eager" sizes="50vw" className="object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-black/85 to-transparent to-60%" />
        <p className="headline absolute inset-x-12 bottom-14 max-w-lg text-5xl text-white">Stay close to the story</p>
      </div>
    </div>
  );
}
