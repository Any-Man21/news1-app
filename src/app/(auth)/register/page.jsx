// "use client";

// import React, { useState } from "react";
// import Link from "next/link";
// import { motion } from "framer-motion";
// import { useForm } from "react-hook-form";

// export default function RegisterPage() {
//   const [showPassword, setShowPassword] = useState(false);

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm();

//   const handleRegisterFunction = (data) => {
//     console.log("New Operative Data:", {
//       name: data.fullName,
//       email: data.email,
//       photo: data.photoUrl,
//       password: data.password,
//       agreed: data.terms,
//     });
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center p-4 font-serif selection:bg-red-900 selection:text-white relative overflow-hidden">
//       <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />

//       <motion.div
//         initial={{ opacity: 0, x: 20 }}
//         animate={{ opacity: 1, x: 0 }}
//         className="w-full max-w-lg z-10"
//       >
//         <div className="text-center mb-6">
//           <h1 className="text-4xl font-black uppercase tracking-tighter text-[#b51212]">
//             The Dragon News
//           </h1>
//           <p className="font-mono text-[10px] uppercase tracking-[0.3em] opacity-60 mt-2">
//             Personnel Enrollment Protocol
//           </p>
//         </div>

//         <div className="card w-full border border-current/20 bg-transparent rounded-none relative overflow-visible shadow-2xl">
//           {/* Recruitment Stamp */}
//           <div className="absolute -top-4 -left-4 w-16 h-16 border border-red-900/40 rounded-full flex items-center justify-center rotate-[-15deg] pointer-events-none">
//             <span className="text-[#b51212] font-mono text-[8px] font-bold text-center leading-none uppercase">
//               Classified
//               <br />
//               Recruit
//             </span>
//           </div>

//           <div className="border-b border-current/20 p-4 flex justify-between items-center bg-current/5">
//             <h2 className="font-mono text-xs font-bold uppercase tracking-widest">
//               Dossier: New_Entry_826
//             </h2>
//           </div>

//           <form
//             className="card-body p-8 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-4"
//             onSubmit={handleSubmit(handleRegisterFunction)}
//           >
//             {/* Full Name */}
//             <div className="form-control w-full md:col-span-2">
//               <label className="label">
//                 <span className="label-text font-mono text-[10px] uppercase tracking-widest font-bold opacity-70">
//                   Full Identification
//                 </span>
//               </label>
//               <input
//                 type="text"
//                 {...register("fullName", { required: "Name record missing" })}
//                 placeholder="ANYMAN"
//                 className="input input-bordered w-full rounded-none bg-transparent border-current/30 focus:border-[#b51212] focus:outline-none transition-all"
//               />
//               {errors.fullName && (
//                 <p className="text-red-600 text-[9px] uppercase mt-1">
//                   {errors.fullName.message}
//                 </p>
//               )}
//             </div>

//             {/* Email */}
//             <div className="form-control w-full">
//               <label className="label">
//                 <span className="label-text font-mono text-[10px] uppercase tracking-widest font-bold opacity-70">
//                   Dispatch Email
//                 </span>
//               </label>
//               <input
//                 type="email"
//                 {...register("email", { required: "Email path required" })}
//                 placeholder="agent@dragon.net"
//                 className="input input-bordered w-full rounded-none bg-transparent border-current/30 focus:border-[#b51212] focus:outline-none transition-all"
//               />
//               {errors.email && (
//                 <p className="text-red-600 text-[9px] uppercase mt-1">
//                   {errors.email.message}
//                 </p>
//               )}
//             </div>

//             {/* Photo URL */}
//             <div className="form-control w-full">
//               <label className="label">
//                 <span className="label-text font-mono text-[10px] uppercase tracking-widest font-bold opacity-70">
//                   Visual ID (URL)
//                 </span>
//               </label>
//               <input
//                 type="url"
//                 {...register("photoUrl", { required: "ID Photo required" })}
//                 placeholder="https://..."
//                 className="input input-bordered w-full rounded-none bg-transparent border-current/30 focus:border-[#b51212] focus:outline-none transition-all text-xs"
//               />
//               {errors.photoUrl && (
//                 <p className="text-red-600 text-[9px] uppercase mt-1">
//                   {errors.photoUrl.message}
//                 </p>
//               )}
//             </div>

//             {/* Password */}
//             <div className="form-control w-full md:col-span-2">
//               <label className="label">
//                 <span className="label-text font-mono text-[10px] uppercase tracking-widest font-bold opacity-70">
//                   Secret Key
//                 </span>
//               </label>
//               <div className="relative">
//                 <input
//                   type={showPassword ? "text" : "password"}
//                   {...register("password", {
//                     required: "Security key required",
//                     minLength: { value: 6, message: "Min 6 characters" },
//                   })}
//                   placeholder="••••••••"
//                   className="input input-bordered w-full rounded-none bg-transparent border-current/30 focus:border-[#b51212] focus:outline-none transition-all"
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="absolute right-3 top-1/2 -translate-y-1/2 font-mono text-[9px] uppercase opacity-50 hover:text-red-800"
//                 >
//                   {showPassword ? "[ Hide ]" : "[ Show ]"}
//                 </button>
//               </div>
//               {errors.password && (
//                 <p className="text-red-600 text-[9px] uppercase mt-1">
//                   {errors.password.message}
//                 </p>
//               )}
//             </div>

//             {/* Required Terms Checkbox */}
//             <div className="form-control md:col-span-2 mt-2">
//               <label className="label cursor-pointer justify-start gap-3">
//                 <input
//                   type="checkbox"
//                   {...register("terms", { required: "Agreement required" })}
//                   className="checkbox checkbox-xs rounded-none border-current/40 checked:border-[#b51212] [--chkbg:#b51212] [--chkfg:white]"
//                 />
//                 <span className="label-text font-mono text-[9px] uppercase tracking-wider opacity-60">
//                   I accept the{" "}
//                   <span className="text-[#b51212] font-bold underline">
//                     Dragon News Pact
//                   </span>{" "}
//                   and non-disclosure terms.
//                 </span>
//               </label>
//               {errors.terms && (
//                 <p className="text-red-600 text-[8px] uppercase mt-1 font-bold">
//                   {errors.terms.message}
//                 </p>
//               )}
//             </div>

//             {/* Action Button */}
//             <div className="form-control mt-6 md:col-span-2">
//               <button className="btn rounded-none bg-[#b51212] hover:bg-red-700 border-none text-white font-serif font-black uppercase tracking-[0.2em] transition-all shadow-lg active:scale-95">
//                 Confirm Enrollment
//               </button>
//             </div>
//           </form>

//           <div className="text-center pb-8">
//             <p className="font-mono text-[10px] uppercase opacity-60">
//               Already have a file?{" "}
//               <Link
//                 href="/login"
//                 className="text-[#b51212] hover:underline font-bold"
//               >
//                 Access Archives
//               </Link>
//             </p>
//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// }

import RegisterPage from "./RegisterClient";
export const metadata = {
  title: "Register | The Dragon News",
  description:
    "Founded in 1826 by Alaric Vane. To Scrutinize the Shadows, To Scribe the Flame.",
  openGraph: {
    title: "Register | The Dragon News",
    description:
      "Explore 200 years of investigative excellence and draconic truth.",
    type: "article",
  },
};

export default function Page() {
  return <RegisterPage />;
}
