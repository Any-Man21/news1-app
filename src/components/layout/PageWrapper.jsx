"use client";
import { motion } from "framer-motion";

export default function PageWrapper({ children }) {
  return (
    <div className="relative flex flex-col min-h-screen selection:bg-red-900 selection:text-white">
      {/* Centralized Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] z-0" />

      {/* Main Content Area 
         - flex-grow: pushes footer to bottom
         - md:min-h-screen: centers content on desktop
         - py-8: provides breathing room on mobile without the "giant gap"
      */}
      <main className="flex-grow flex items-center justify-center w-full px-4 py-8 md:py-0 z-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-lg"
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
}
