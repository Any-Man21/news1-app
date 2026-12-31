"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [state, setState] = useState({ status: "idle" });

  const submit = async (e) => {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    setState({ status: "sending" });
    try {
      const res = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
      const data = await res.json();
      setState(res.ok ? { status: "done" } : { status: "error", message: data.error });
    } catch {
      setState({ status: "error", message: "You appear to be offline. Please try again." });
    }
  };

  if (state.status === "done") return <p role="status" className="font-serif text-xl">Thank you. You are on the list.</p>;

  return (
    <form onSubmit={submit}>
      <label htmlFor="newsletter-email" className="mb-2 block text-sm font-semibold">Email address</label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input id="newsletter-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className="min-h-12 flex-1 rounded-[2px] border border-white/45 bg-transparent px-4 text-base text-white placeholder:text-white/60 hover:border-white" />
        <button className="btn min-h-12" disabled={state.status === "sending"}>{state.status === "sending" ? "Signing up" : "Sign up"}</button>
      </div>
      {state.status === "error" && <p role="alert" className="mt-2 text-sm text-[#ffb3ab]">{state.message}</p>}
    </form>
  );
}
