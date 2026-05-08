"use client";

import { motion } from "framer-motion";

const DragonLoading = () => {
  return (
    <div className="fixed inset-0 z-[500] flex flex-col items-center justify-center bg-[#f4f1ea] dark:bg-[#0f0d0c] transition-colors duration-700 px-4">
      <div className="relative flex flex-col items-center">
        <motion.div
          animate={{
            scale: [1, 1.2, 1, 1.1, 1],
            opacity: [0.7, 1, 0.8, 1, 0.7],
            rotate: [-2, 2, -1, 3, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="w-5 h-8 md:w-6 md:h-10 bg-gradient-to-t from-orange-500 via-red-600 to-transparent rounded-full blur-[2px] shadow-[0_0_20px_rgba(181,18,18,0.8)] mb-[-3px] md:mb-[-5px] z-10"
        />

        <motion.div
          initial={{ height: 100 }}
          animate={{ height: [100, 80, 100] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="relative w-8 md:w-10 bg-slate-800 dark:bg-slate-700 border-x-2 border-black/20 dark:border-white/10 overflow-hidden"
          style={{ borderRadius: "4px 4px 0 0" }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute top-0 w-full h-3 md:h-4 bg-slate-900 rounded-full blur-[1px]"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent" />
        </motion.div>

        <motion.div
          animate={{
            height: [0, 30, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            times: [0, 0.7, 1],
            ease: "easeIn",
          }}
          className="w-[2px] md:w-[3px] bg-slate-900 absolute top-[110px] md:top-[130px] rounded-full"
        />

        <div className="mt-8 md:mt-12 text-center px-4">
          <motion.h2
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="font-serif text-lg md:text-xl font-black uppercase tracking-[0.3em] md:tracking-[0.5em] text-black dark:text-[#d4cbb3]"
          >
            Illuminating the Void
          </motion.h2>
          <p className="font-mono text-[9px] md:text-[10px] mt-1.5 md:mt-2 uppercase tracking-widest text-red-700 animate-pulse">
            Transmitting Dispatch #8...
          </p>
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
    </div>
  );
};

export default DragonLoading;
