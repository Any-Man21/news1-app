"use client";

import { useState } from "react";
import { FaGithub, FaGoogle } from "react-icons/fa";
import { authClient } from "@/lib/auth-client";

export default function SocialSignIn({ next }) {
  const [problem, setProblem] = useState("");
  const go = async (provider) => {
    setProblem("");
    const { error } = await authClient.signIn.social({ provider, callbackURL: next });
    if (error) setProblem("That sign-in is not available right now. Please use your email.");
  };
  return (
    <div className="mt-6">
      <div className="mb-4 flex items-center gap-4 text-sm text-muted before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">or</div>
      <div className="grid gap-3 sm:grid-cols-2">
        <button type="button" className="btn-quiet" onClick={() => go("google")}><FaGoogle aria-hidden /> Google</button>
        <button type="button" className="btn-quiet" onClick={() => go("github")}><FaGithub aria-hidden /> GitHub</button>
      </div>
      {problem && <p role="alert" className="mt-3 text-sm text-brand">{problem}</p>}
    </div>
  );
}
