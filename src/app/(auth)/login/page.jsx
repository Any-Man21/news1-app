// "use client";

import LoginPage from "./LoginClient";

// import React, { useState } from "react";
// import Link from "next/link";
// import { motion } from "framer-motion";
// import { useForm } from "react-hook-form";

// export default function LoginPage() {
//   const [showPassword, setShowPassword] = useState(true);

//   const {
//     register,
//     handleSubmit,
//     watch,
//     formState: { errors },
//   } = useForm();
//   // function to store and handle data
//   // const handleLoginFunction = (e) => {
//   //   e.preventDefault();
//   //   const email = e.target.email.value;
//   //   const password = e.target.password.value;
//   //   console.log("Email:", email);
//   //   console.log("Password:", password);
//   // };

//   const handleLoginFunction = (data) => {
//     console.log("Email:", data.email);
//     console.log("Password:", data.password);
//   };
//   return (
//     /* Removed hardcoded bg - now it inherits from your Layout/Provider */
//     <div className="min-h-screen flex items-center justify-center p-4 font-serif selection:bg-red-900 selection:text-white relative overflow-hidden">
//       {/* Texture overlay - stays subtle in both themes */}
//       <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />

//       <motion.div
//         initial={{ opacity: 0, y: 10 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="w-full max-w-md z-10"
//       >
//         <div className="text-center mb-8">
//           <h1 className="text-4xl font-black uppercase tracking-tighter text-[#b51212]">
//             The Dragon News
//           </h1>
//           <p className="font-mono text-[10px] uppercase tracking-[0.3em] opacity-60 mt-2">
//             Identity Audit Required
//           </p>
//         </div>

//         {/* Card set to bg-transparent with a border that adapts to text color */}
//         <div className="card w-full border border-current/20 bg-transparent rounded-none relative">
//           <div className="border-b border-current/20 p-4 flex justify-between items-center bg-current/5">
//             <h2 className="font-mono text-xs font-bold uppercase tracking-widest">
//               Case File: Login_Auth
//             </h2>
//             <div className="w-2 h-2 bg-red-700 animate-pulse"></div>
//           </div>

//           <form
//             className="card-body p-8 md:p-10"
//             onSubmit={handleSubmit(handleLoginFunction)}
//           >
//             {/* Email Field */}
//             <div className="form-control w-full">
//               <label className="label">
//                 <span className="label-text font-mono text-[10px] uppercase tracking-widest font-bold opacity-70">
//                   Operative Email
//                 </span>
//               </label>
//               <input
//                 type="email"
//                 // name="email"
//                 {...register("email", { required: "Email is required" })}
//                 autoComplete="off"
//                 placeholder="serial"
//                 className="input input-bordered w-full rounded-none bg-transparent border-current/30 focus:border-[#b51212] focus:outline-none transition-all"
//                 // required
//               />
//               {errors.email && (
//                 <p className="text-red-500 text-[10px] uppercase">
//                   {errors.email.message}
//                 </p>
//               )}
//             </div>

//             {/* Password Field */}
//             <div className="form-control w-full mt-4">
//               <label className="label">
//                 <span className="label-text font-mono text-[10px] uppercase tracking-widest font-bold opacity-70">
//                   Secret Key
//                 </span>
//               </label>
//               <input
//                 type={showPassword ? "text" : "password"}
//                 // name="password"
//                 {...register("password", { required: "Password is required" })}
//                 autoComplete="new-password"
//                 placeholder="code"
//                 className="input input-bordered w-full rounded-none bg-transparent border-current/30 focus:border-[#b51212] focus:outline-none transition-all"
//                 // required
//               />
//               {errors.password && (
//                 <p className="text-red-500 text-[10px] uppercase">
//                   {errors.password.message}
//                 </p>
//               )}
//               <label className="label justify-end">
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="label-text-alt font-mono text-[9px] uppercase hover:text-red-800 opacity-50"
//                 >
//                   {showPassword ? "[ Hide Key ]" : "[ Show Key ]"}
//                 </button>
//               </label>
//             </div>

//             {/* Red Action Button */}
//             <div className="form-control mt-10">
//               <button className="btn rounded-none bg-[#b51212] hover:bg-red-700 border-none text-white font-serif font-black uppercase tracking-[0.2em] transition-all shadow-lg">
//                 Verify Clearance
//               </button>
//             </div>

//             <div className="mt-8 pt-6 border-t border-current/10 text-center">
//               <p className="font-mono text-[10px] uppercase opacity-60">
//                 Unregistered Talent?{" "}
//                 <Link
//                   href="/register"
//                   className="text-[#b51212] hover:underline font-bold"
//                 >
//                   Enlist Here
//                 </Link>
//               </p>
//             </div>
//           </form>
//           <div className="text-center mb-10">
//             Have no File yet?{" "}
//             <Link
//               href="/register"
//               className="text-[#b51212] hover:underline font-bold"
//             >
//               Register Here
//             </Link>{" "}
//           </div>
//         </div>

//         <div className="mt-8 flex justify-between items-center px-2 opacity-20">
//           <p className="font-mono text-[8px] uppercase tracking-tighter">
//             Node: DN-826-BD
//           </p>
//           <p className="font-mono text-[8px] uppercase tracking-tighter">
//             Status: Transparent Node
//           </p>
//         </div>
//       </motion.div>
//     </div>
//   );
// }

export const metadata = {
  title: "Login | The Dragon News",
  description:
    "Founded in 1826 by Alaric Vane. To Scrutinize the Shadows, To Scribe the Flame.",
  openGraph: {
    title: "Login | The Dragon News",
    description:
      "Explore 200 years of investigative excellence and draconic truth.",
    type: "article",
  },
};

export default function Page() {
  return <LoginPage />;
}
