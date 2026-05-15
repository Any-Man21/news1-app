"use client";
import { authClient } from "@/lib/auth-client";
import { FaGithub, FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

const RightSideBar = () => {
  const handleGoogleSignin = async () => {
    const data = await authClient.signIn.social({
      provider: "google",
    });
  };
  const handleGithubSignin = async () => {
    const data = await authClient.signIn.social({
      provider: "github",
    });
  };
  return (
    <aside className="space-y-6 md:space-y-8 font-serif text-black dark:text-[#d4cbb3]">
      <section>
        <h2 className="font-black text-lg md:text-xl uppercase tracking-tighter mb-3 md:mb-4 border-l-4 border-red-700 apl-3">
          Identify Yourself
        </h2>
        <div className="flex flex-col gap-2.5 md:gap-3">
          <button
            className="flex items-center justify-center gap-2 w-full py-2.5 md:py-3 border-2 border-black dark:border-[#3d332d] hover:bg-[#f4f1ea] dark:hover:bg-[#1a1817] transition-all font-bold uppercase text-[10px] md:text-xs tracking-widest group"
            onClick={handleGoogleSignin}
          >
            <FcGoogle className="text-base md:text-lg group-hover:scale-125 transition-transform" />{" "}
            Access with Google
          </button>
          <button
            className="flex items-center justify-center gap-2 w-full py-2.5 md:py-3 border-2 border-black dark:border-[#3d332d] hover:bg-[#f4f1ea] dark:hover:bg-[#1a1817] transition-all font-bold uppercase text-[10px] md:text-xs tracking-widest group"
            onClick={handleGithubSignin}
          >
            <FaGithub className="text-base md:text-lg group-hover:scale-125 transition-transform" />{" "}
            Access with GitHub
          </button>
        </div>
      </section>

      <section>
        <h2 className="font-black text-lg md:text-xl uppercase tracking-tighter mb-3 md:mb-4 border-l-4 border-red-700 pl-3">
          Network Links
        </h2>
        <div className="border border-black/20 dark:border-[#3d332d] rounded-sm divide-y divide-black/10 dark:divide-[#3d332d]">
          <a
            href="https://facebook.com/your-profile"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 md:gap-3 p-3 md:p-4 hover:bg-[#f4f1ea] dark:hover:bg-[#1a1817] transition-colors group"
          >
            <div className="p-1.5 md:p-2 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-600">
              <FaFacebookF className="text-sm md:text-base" />
            </div>
            <span className="font-bold text-sm group-hover:tracking-widest transition-all">
              Facebook
            </span>
          </a>
          <a
            href="https://twitter.com/your-profile"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 md:gap-3 p-3 md:p-4 hover:bg-[#f4f1ea] dark:hover:bg-[#1a1817] transition-colors group"
          >
            <div className="p-1.5 md:p-2 bg-sky-100 dark:bg-sky-900/30 rounded-full text-sky-500">
              <FaTwitter className="text-sm md:text-base" />
            </div>
            <span className="font-bold text-sm group-hover:tracking-widest transition-all">
              Twitter
            </span>
          </a>
          <a
            href="https://instagram.com/your-profile"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 md:gap-3 p-3 md:p-4 hover:bg-[#f4f1ea] dark:hover:bg-[#1a1817] transition-colors group"
          >
            <div className="p-1.5 md:p-2 bg-pink-100 dark:bg-pink-900/30 rounded-full text-pink-600">
              <FaInstagram className="text-sm md:text-base" />
            </div>
            <span className="font-bold text-sm group-hover:tracking-widest transition-all">
              Instagram
            </span>
          </a>
        </div>
      </section>

      <section className="p-4 md:p-6 border-2 border-double border-black/20 dark:border-[#3d332d] relative overflow-hidden">
        <div className="absolute top-0 right-0 p-1 bg-red-700 text-white text-[7px] md:text-[8px] font-mono animate-pulse">
          LIVE FEED
        </div>
        <h2 className="font-black text-lg md:text-xl uppercase tracking-tighter mb-4 md:mb-6 underline">
          The Unwritten
        </h2>

        <div className="space-y-6 md:space-y-8">
          <div className="relative group">
            <p className="text-[9px] md:text-[10px] font-mono text-red-700 mb-1 tracking-[0.1em] md:tracking-[0.2em] uppercase">
              Incoming Transmission...
            </p>
            <h3 className="text-base md:text-lg font-black leading-none group-hover:text-red-700 transition-colors cursor-help">
              THE EIGHTH SKY <br /> IS FALLING.
            </h3>
            <div className="w-full h-[2px] bg-black dark:bg-white mt-2 origin-left scale-x-50 group-hover:scale-x-100 transition-transform duration-700"></div>
          </div>

          <div className="relative group">
            <p className="text-[9px] md:text-[10px] font-mono text-red-700 mb-1 tracking-[0.1em] md:tracking-[0.2em] uppercase">
              Redacted Report
            </p>
            <div className="bg-black text-white px-1 inline-block text-base md:text-lg font-black group-hover:bg-transparent group-hover:text-black dark:group-hover:text-white transition-all duration-300">
              MERN-SHARD DISCOVERED
            </div>
            <p className="text-xs md:text-sm italic mt-1.5 md:mt-2 opacity-60 italic">
              Location: Infernia Deep-Stacks
            </p>
          </div>

          <div className="relative group">
            <p className="text-[9px] md:text-[10px] font-mono text-red-700 mb-1 tracking-[0.1em] md:tracking-[0.2em] uppercase">
              Personnel Update
            </p>
            <h3 className="text-base md:text-lg font-black italic group-hover:translate-x-1 md:group-hover:translate-x-2 transition-transform">
              Z. VANE ENTERS <br /> THE VOID.
            </h3>
          </div>
        </div>
      </section>

      <div className="p-6 md:p-8 border-t-4 border-red-700 shadow-2xl relative overflow-hidden group">
        <div className="absolute inset-0 whitespace-nowrap opacity-10 flex items-center pointer-events-none">
          <div className="animate-marquee text-white font-black text-4xl sm:text-5xl uppercase italic">
            TRUTH IS COMING TRUTH IS COMING TRUTH IS COMING
          </div>
        </div>

        <div className="relative z-10 text-center">
          <h2 className="text-white font-black text-2xl sm:text-3xl md:text-4xl uppercase tracking-tighter leading-none mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-500">
            JOIN THE <br /> REVOLUTION
          </h2>
          <p className="text-red-500 font-mono text-[9px] md:text-[10px] tracking-[0.2em] md:tracking-[0.4em] mb-4 md:mb-6 animate-pulse">
            ESTABLISHED 1826
          </p>
          <button className="px-4 md:px-6 py-1.5 md:py-2 border border-white text-white font-bold uppercase text-[9px] md:text-[10px] tracking-widest hover:bg-white hover:text-black transition-all">
            Unlock Archives
          </button>
        </div>
      </div>
    </aside>
  );
};

export default RightSideBar;
