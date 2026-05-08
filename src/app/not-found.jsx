"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function NotFound() {
  const [omens, setOmens] = useState([]);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    const phrases = [
      "The ink hath dried where truth once bled.",
      "A page foretold, yet never written.",
      "The scribes whisper of a vanished decree.",
      "Time itself misplaced this record.",
      "Even the archives deny thy query.",
    ];

    const interval = setInterval(() => {
      setOmens((prev) => [
        ...prev,
        phrases[Math.floor(Math.random() * phrases.length)],
      ]);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen  text-[#e8dcc4] flex flex-col items-center justify-center overflow-hidden relative font-serif">
      {/* Background flicker */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-black via-[#1a120b] to-black opacity-80"
        animate={{ opacity: [0.7, 0.9, 0.75] }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-6xl md:text-8xl font-bold tracking-widest text-center z-10"
      >
        404
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-4 text-xl md:text-2xl italic text-center z-10"
      >
        "Lo, the page thou seekest hath been erased from the annals of time."
      </motion.h2>

      {/* Interactive prophecy button */}
      <motion.button
        whileHover={{ scale: 1.1, rotate: -1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setClicked(!clicked)}
        className="mt-10 px-6 py-3 border border-[#e8dcc4] rounded-full text-lg hover:bg-[#e8dcc4] hover:text-black transition z-10"
      >
        Summon Prophecy
      </motion.button>

      {/* Prophecy reveal */}
      {clicked && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-6 text-center max-w-xl z-10"
        >
          <p className="italic">
            "Beyond this void lies either truth... or a better URL."
          </p>
        </motion.div>
      )}

      {/* Floating omens */}
      <div className="absolute bottom-10 space-y-2 text-sm opacity-70 text-center">
        {omens.slice(-4).map((omen, index) => (
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {omen}
          </motion.p>
        ))}
      </div>

      {/* Cursor-following ghost */}
      <Ghost />
      <Link href="/">
        <motion.button
          whileHover={{ scale: 1.1, rotate: -1 }}
          whileTap={{ scale: 0.95 }}
          className="absolute top-4 right-4 px-6 py-3 border border-[#e8dcc4] rounded-full text-lg hover:bg-[#e8dcc4] hover:text-black transition z-10"
        >
          Home
        </motion.button>
      </Link>
    </div>
  );
}

function Ghost() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <motion.div
      animate={{ x: pos.x - 20, y: pos.y - 20 }}
      transition={{ type: "spring", stiffness: 50 }}
      className="pointer-events-none fixed w-10 h-10 bg-[#e8dcc4] rounded-full blur-xl opacity-20"
    />
  );
}
