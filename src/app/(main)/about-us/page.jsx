// "use client";

import AboutPage from "./AboutClient";

// import React, { useState } from "react";
// import { motion } from "framer-motion";

// export default function AboutPage() {
//   const [isMagnified, setIsMagnified] = useState(false);

//   return (
//     <div className="min-h-screen  text-[#d4cbb3] font-serif selection:bg-red-900 selection:text-white">
//       {/* Grainy Texture Overlay */}
//       <div className="fixed inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] z-50" />

//       {/* Main Content Container */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         className="max-w-5xl mx-auto p-6 md:p-16"
//       >
//         {/* Masthead - The Dragon News */}
//         <header className="border-b-2 border-[#d4cbb3] pb-6 mb-16 text-center">
//           <div className="flex flex-col items-center">
//             <motion.div
//               whileHover={{ rotate: 5, scale: 1.1 }}
//               className="text-6xl md:text-9xl font-black uppercase tracking-tighter text-[#b51212] drop-shadow-[0_2px_2px_rgba(255,255,255,0.1)]"
//             >
//               The Dragon News
//             </motion.div>
//             <p className="text-[10px] tracking-[0.5em] uppercase mt-4 opacity-70">
//               "To Scrutinize the Shadows, To Scribe the Flame" — Est. 1826
//             </p>
//           </div>
//         </header>

//         {/* The Investigation Board (Introduction) */}
//         <section className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
//           <div className="md:col-span-2 space-y-6">
//             <h2 className="text-3xl font-bold italic border-l-4 border-red-700 pl-4 uppercase">
//               The Forensic Origin
//             </h2>
//             <p className="text-lg leading-relaxed text-justify opacity-90">
//               Founded in the winter of 1826 by the renegade investigator
//               **Alaric Vane**, The Dragon News was never meant to be a mere
//               broadsheet. It was conceived as a forensic ledger—a tool to
//               dissect the rising corruption within the High Council. While
//               others printed fluff, Vane treated every headline like a crime
//               scene, every source like a suspect, and every ink-drop like a
//               piece of evidence.
//             </p>
//             <p className="italic text-[#8c8273]">
//               "We do not seek the story; we seek the motive. A headline is just
//               a corpse waiting for an autopsy." — Alaric Vane, 1834.
//             </p>
//           </div>

//           {/* Interactive "Evidence" Card */}
//           <motion.div
//             whileHover={{ scale: 1.02, rotate: -1 }}
//             className="bg-[#1a1817] p-6 border border-[#3d332d] shadow-2xl relative"
//           >
//             <div className="absolute -top-3 -right-3 bg-red-700 text-white text-[10px] px-2 py-1 font-mono uppercase tracking-widest">
//               Classified
//             </div>
//             <div className="w-12 h-12 border-2 border-red-900 rounded-full flex items-center justify-center mb-4 opacity-50">
//               🔍
//             </div>
//             <h4 className="font-bold uppercase text-xs mb-2 tracking-widest text-red-600">
//               The Lens of Truth
//             </h4>
//             <p className="text-xs font-mono opacity-60">
//               Every journalist at The Dragon News is trained in the 'Vane
//               Method' of Criminology. We don't just report events; we map the
//               sociopathic tendencies of the world's most powerful entities.
//             </p>
//           </motion.div>
//         </section>

//         {/* Specialized Branches */}
//         <section className="mb-24">
//           <h3 className="text-sm font-mono uppercase tracking-[0.4em] mb-12 text-center text-red-500">
//             The Operational Branches
//           </h3>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//             {[
//               {
//                 title: "Crimson Desk",
//                 desc: "Specializing in High-Order Homicide & Political Assassinations.",
//               },
//               {
//                 title: "The Aether Lab",
//                 desc: "Forensic analysis of digital anomalies and code-based conspiracies.",
//               },
//               {
//                 title: "The Shadow Watch",
//                 desc: "Undercover operations within the hidden guilds of the Eighth Sky.",
//               },
//               {
//                 title: "Prophetic Analysis",
//                 desc: "Determining the probability of future catastrophes through data-scrying.",
//               },
//             ].map((branch, i) => (
//               <div
//                 key={i}
//                 className="p-4 border border-[#3d332d] hover:border-red-700 transition-colors"
//               >
//                 <h5 className="font-bold uppercase text-sm mb-2 underline">
//                   {branch.title}
//                 </h5>
//                 <p className="text-xs opacity-70 italic">{branch.desc}</p>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* History & Milestones Timeline */}
//         <section className="relative border-l-2 border-dashed border-[#3d332d] ml-4 pl-12 space-y-16 py-10">
//           <h3 className="absolute -left-4 -top-8 bg-[#0f0d0c] px-4 font-mono text-xs uppercase tracking-widest text-red-600">
//             The 200-Year Audit
//           </h3>

//           <div className="relative group">
//             <div className="absolute -left-[54px] top-1 w-3 h-3 bg-red-700 rounded-full" />
//             <h4 className="text-xl font-black">
//               1852: The Obsidian Award for Brave Journalism
//             </h4>
//             <p className="text-sm opacity-80 mt-2">
//               Awarded for our coverage of the 'Dread Whisper' murders. Our
//               reporters spent 40 days in the sewers to track the suspect,
//               eventually revealing a conspiracy involving the City Mayor.
//             </p>
//           </div>

//           <div className="relative group">
//             <div className="absolute -left-[54px] top-1 w-3 h-3 bg-red-700 rounded-full" />
//             <h4 className="text-xl font-black">1904: The Great Archive Fire</h4>
//             <p className="text-sm opacity-80 mt-2">
//               An arson attempt aimed at destroying our 'Corruption Index.' We
//               saved the files, though they remain stained with soot—now known as
//               the 'Black Pages' of The Dragon News history.
//             </p>
//           </div>

//           <div className="relative group">
//             <div className="absolute -left-[54px] top-1 w-3 h-3 bg-[#3d332d] border border-red-700 rounded-full" />
//             <h4 className="text-xl font-black">
//               1988: Golden Quill of the High Council
//             </h4>
//             <p className="text-sm opacity-80 mt-2">
//               Recognized for the 'Shadow Economy' expose, which mapped $4.2B in
//               stolen resonance credits being funneled into the Underworld.
//             </p>
//           </div>

//           <div className="relative group">
//             <div className="absolute -left-[54px] top-1 w-3 h-3 bg-red-700 animate-pulse rounded-full" />
//             <h4 className="text-xl font-black">2026: The Digital Awakening</h4>
//             <p className="text-sm opacity-80 mt-2">
//               Under the leadership of the Next-Gen Vanes, we transition to the
//               MERN architecture, ensuring our investigations are immutable and
//               accessible to the masses via the decentralized aether.
//             </p>
//           </div>
//         </section>

//         {/* Footer / Sign-off */}
//         <footer className="mt-32 text-center opacity-40 border-t border-[#3d332d] pt-12">
//           <div className="text-[10px] font-mono uppercase tracking-[0.2em] space-y-2">
//             <p>Case File No: TDN-ABOUT-1826-2026</p>
//             <p>Authorized by: THE DRAGON EDITORIAL BOARD</p>
//             <p className="text-red-700">DO NOT DISTRIBUTE WITHOUT PERMIT</p>
//           </div>
//         </footer>
//       </motion.div>

//       {/* Fixed Magnifying Glass Visual Element */}
//       <div className="fixed bottom-10 right-10 w-24 h-24 border-4 border-[#3d332d] rounded-full opacity-20 pointer-events-none flex items-center justify-center">
//         <div className="w-1 h-16 bg-[#3d332d] rotate-45 translate-y-12 translate-x-12" />
//       </div>
//     </div>
//   );
// }

// THE METADATA LOCKBOX
export const metadata = {
  title: "About Us | The Dragon News",
  description:
    "Founded in 1826 by Alaric Vane. To Scrutinize the Shadows, To Scribe the Flame.",
  openGraph: {
    title: "About The Dragon News Archives",
    description:
      "Explore 200 years of investigative excellence and draconic truth.",
    type: "article",
  },
};

export default function Page() {
  return <AboutPage />;
}
