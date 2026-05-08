// "use client";

import CareersPage from "./CarrerClient";

// import React, { useState } from "react";
// import { motion } from "framer-motion";

// export default function CareersPage() {
//   const [submitted, setSubmitted] = useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setSubmitted(true);
//   };

//   return (
//     <div className="min-h-screen  text-[#c4b5a3] font-serif p-4 md:p-12 selection:bg-red-900">
//       {/* Background Dust Effect */}
//       <div className="fixed inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/dust.png')]" />

//       <motion.div
//         initial={{ opacity: 0, scale: 0.98 }}
//         animate={{ opacity: 1, scale: 1 }}
//         className="max-w-5xl mx-auto border-x border-[#2a2420] bg-[#141210] shadow-2xl overflow-hidden"
//       >
//         {/* Header - Call to Arms */}
//         <div className="bg-[#b51212] text-black p-10 text-center relative">
//           <div className="absolute top-2 left-2 border border-black/20 p-1 text-[8px] font-mono">
//             CODE: FIRE-QUILL
//           </div>
//           <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-2">
//             Wanted: Truth Seekers
//           </h1>
//           <p className="font-mono text-xs uppercase tracking-[0.3em] font-bold">
//             The Dragon News is Recruiting Operatives
//           </p>
//           <p className="text-xs font-extrabold">
//             {" "}
//             Recommended:
//             <small> Some Secrets Can Only Revealed In The Dark</small>{" "}
//           </p>
//         </div>

//         {/* The Analogy Section */}
//         <section className="p-8 md:p-16 space-y-12">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
//             <div>
//               <h2 className="text-2xl font-bold uppercase italic text-red-600 mb-6 underline decoration-double">
//                 The Anatomy of a Dragon Journalist
//               </h2>
//               <p className="leading-relaxed opacity-90 text-lg italic">
//                 "We do not hire 'writers.' We hire hunters. Our ink is not made
//                 of carbon, but of the friction between the oppressor and the
//                 oppressed. If you fear the dark, apply to the local tabloids. If
//                 you wish to set the dark on fire, you are home."
//               </p>
//             </div>
//             <div className="border-2 border-[#3d332d] p-6 bg-[#0a0908] relative">
//               <div className="absolute -top-4 -left-4 bg-[#3d332d] p-2 text-xs font-mono text-white">
//                 PHYSICAL REQS
//               </div>
//               <ul className="space-y-3 text-sm font-mono opacity-80">
//                 <li>• Ability to type 90wpm while under magical duress.</li>
//                 <li>• High resistance to 'Truth-Serum' interrogation.</li>
//                 <li>• Fluent in MERN-stack sorcery and Aether-scraping.</li>
//                 <li>• No fear of the Eighth Sky's gravitational shifts.</li>
//               </ul>
//             </div>
//           </div>

//           <hr className="border-[#3d332d]" />

//           {/* Open Roles - The "Units" */}
//           <div>
//             <h3 className="text-center font-mono text-xs uppercase tracking-widest mb-10 text-gray-500">
//               Available Deployments
//             </h3>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//               {[
//                 {
//                   role: "Criminology Intern",
//                   type: "Field Training",
//                   desc: "For those with raw talent and no fear of blood-ink. You will shadow senior hunters in the gutters of Infernia.",
//                 },
//                 {
//                   role: "Lead Aether Scribe",
//                   type: "Full Deployment",
//                   desc: "Expert Next.js/Python developers who can build digital prisons for corruption using immutable ledgers.",
//                 },
//                 {
//                   role: "Ghost Reporter",
//                   type: "Deep Undercover",
//                   desc: "Operating in the shadows. You don't exist, but your headlines will change the course of the Seven Skies.",
//                 },
//               ].map((job, i) => (
//                 <motion.div
//                   key={i}
//                   whileHover={{ y: -5, borderColor: "#b51212" }}
//                   className="p-6 border border-[#2a2420] bg-[#1a1816] cursor-help transition-all"
//                 >
//                   <p className="text-[10px] text-red-700 font-mono mb-2">
//                     {job.type}
//                   </p>
//                   <h4 className="font-bold text-xl mb-4">{job.role}</h4>
//                   <p className="text-xs opacity-70 leading-relaxed">
//                     {job.desc}
//                   </p>
//                 </motion.div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* The Application Form - "The Oath" */}
//         <section
//           id="apply"
//           className="bg-[#f4f1ea] text-[#1a1614] p-8 md:p-16 border-t-8 border-red-700"
//         >
//           <div className="max-w-2xl mx-auto">
//             <div className="text-center mb-12">
//               <h2 className="text-4xl font-black uppercase tracking-tighter mb-2">
//                 Sign the Ledger
//               </h2>
//               <p className="text-sm italic font-serif">
//                 By submitting this form, you acknowledge that the truth is a
//                 one-way street.
//               </p>
//             </div>

//             {submitted ? (
//               <motion.div
//                 initial={{ scale: 0.8 }}
//                 animate={{ scale: 1 }}
//                 className="p-10 border-4 border-dashed border-black text-center"
//               >
//                 <h3 className="text-2xl font-bold mb-4 italic">
//                   The Raven has taken flight.
//                 </h3>
//                 <p>
//                   Your dossier is being analyzed by the High Editors. Do not
//                   contact us. We will find you in the shadows.
//                 </p>
//               </motion.div>
//             ) : (
//               <form
//                 onSubmit={handleSubmit}
//                 className="space-y-6 font-mono text-xs"
//               >
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   <div className="flex flex-col gap-2">
//                     <label className="font-bold uppercase tracking-widest">
//                       Codename / Alias
//                     </label>
//                     <input
//                       required
//                       type="text"
//                       className="bg-transparent border-b-2 border-black p-2 focus:outline-none focus:border-red-700 transition-colors"
//                       placeholder="e.g. Z. Vane"
//                     />
//                   </div>
//                   <div className="flex flex-col gap-2">
//                     <label className="font-bold uppercase tracking-widest">
//                       Aether Address (Email)
//                     </label>
//                     <input
//                       required
//                       type="email"
//                       className="bg-transparent border-b-2 border-black p-2 focus:outline-none focus:border-red-700 transition-colors"
//                       placeholder="user@aether.net"
//                     />
//                   </div>
//                 </div>

//                 <div className="flex flex-col gap-2">
//                   <label className="font-bold uppercase tracking-widest">
//                     Primary Skill (Resonance)
//                   </label>
//                   <select className="bg-transparent border-b-2 border-black p-2 focus:outline-none">
//                     <option>Investigative Criminology</option>
//                     <option>Full-Stack Sorcery (MERN)</option>
//                     <option>Undercover Espionage</option>
//                     <option>Prophetic Data-Scrying</option>
//                   </select>
//                 </div>

//                 <div className="flex flex-col gap-2">
//                   <label className="font-bold uppercase tracking-widest">
//                     Why do you seek the flame?
//                   </label>
//                   <textarea
//                     rows="4"
//                     className="bg-transparent border-2 border-black p-4 focus:outline-none focus:bg-white transition-all"
//                     placeholder="Tell us your motive..."
//                   ></textarea>
//                 </div>

//                 <motion.button
//                   whileHover={{ scale: 1.02 }}
//                   whileTap={{ scale: 0.98 }}
//                   type="submit"
//                   className="w-full bg-black text-white p-4 uppercase font-black tracking-[0.5em] hover:bg-red-700 transition-colors"
//                 >
//                   Submit Dossier
//                 </motion.button>
//               </form>
//             )}
//           </div>
//         </section>

//         {/* Decorative Footer */}
//         <footer className="p-6 text-center text-[10px] opacity-40 font-mono bg-black text-white">
//           <p>© 1826-2026 THE DRAGON NEWS — PERSONNEL DIVISION</p>
//           <p>
//             WARNING: FALSE APPLICATIONS ARE SUBJECT TO RETRIBUTION FROM THE
//             CRIMSON DESK.
//           </p>
//         </footer>
//       </motion.div>
//     </div>
//   );
// }

export const metadata = {
  title: "Career: Field Agents | The Dragon News",
  description:
    "The Dragon News is seeking sharp minds for the Crimson Desk and Aether Lab. Apply for active investigative dossiers and join the legacy of Alaric Vane.",
  openGraph: {
    title: "Enlist in the Dragon News Network",
    description:
      "Are you prepared to scrutinize the shadows? Active openings for Forensic Analysts and Field Dispatchers.",
    images: [
      {
        url: "/career-recruitment-dossier.png", // A thematic image for social shares
        width: 1200,
        height: 630,
        alt: "The Dragon News Recruitment File",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Join the Investigation | DNN Careers",
    description:
      "Recruiting the next generation of truth-seekers. MERN-stack proficiency and investigative instincts required.",
  },
};

export default function Page() {
  return <CareersPage />;
}
