"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import Field from "@/components/account/Field";

const ROLES = [
  ["Investigations intern", "Training post", "Work beside senior reporters, learning how to check records, protect sources and build a story that stands up."],
  ["Front-end developer", "Full time", "Build fast, accessible pages in Next.js with our reporters and designers."],
  ["Field correspondent", "Contract", "Report from the region with regular support from an editor and a safety adviser."],
];

export default function CareersPage() {
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm({ defaultValues: { role: ROLES[0][0] } });
  const [sent, setSent] = useState(false);
  const [problem, setProblem] = useState("");

  const apply = (role) => {
    setValue("role", role);
    document.getElementById("apply").scrollIntoView();
  };
  const submit = async (values) => {
    setProblem("");
    try {
      const res = await fetch("/api/applications", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setSent(true);
    } catch (e) {
      setProblem(e.message || "We could not send that. Please try again.");
    }
  };

  return (
    <div className="wrap pt-10 md:pt-16">
      <header className="max-w-4xl">
        <h1 className="headline text-5xl md:text-7xl">Do work that has to be right</h1>
        <p className="mt-6 max-w-2xl font-serif text-xl leading-relaxed text-muted md:text-2xl">We hire curious, careful people and give them time to check things twice.</p>
      </header>
      <section className="mt-14 md:mt-20" aria-labelledby="roles">
        <div className="rule mb-3 h-0.5 bg-ink" />
        <h2 id="roles" className="section-title">Open roles</h2>
        <ul className="mt-2 divide-y divide-line">
          {ROLES.map(([role, type, text]) => (
            <li key={role} className="grid gap-x-8 gap-y-3 py-6 md:grid-cols-[1fr_1.5fr_auto] md:items-center">
              <div><h3 className="headline text-2xl">{role}</h3><p className="text-muted">{type}</p></div>
              <p className="leading-relaxed text-muted">{text}</p>
              <button type="button" className="btn-quiet justify-self-start" onClick={() => apply(role)} aria-label={`Apply for ${role}`}>Apply</button>
            </li>
          ))}
        </ul>
      </section>
      <section id="apply" className="mt-14 bg-wash p-5 md:mt-20 md:p-12" aria-labelledby="apply-title">
        <div className="mx-auto max-w-2xl">
          <h2 id="apply-title" className="section-title">Apply</h2>
          {sent ? <p role="status" className="mt-4 font-serif text-xl">Thank you. Your application has reached our hiring editor.</p> : (
            <form onSubmit={handleSubmit(submit)} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field label="Full name" autoComplete="name" error={errors.name} {...register("name", { required: "Enter your name" })} />
              <Field label="Email address" type="email" autoComplete="email" error={errors.email} {...register("email", { required: "Enter your email address" })} />
              <div className="sm:col-span-2">
                <label htmlFor="role" className="mb-1.5 block text-sm font-semibold">Role</label>
                <select id="role" className="field" {...register("role")}>{ROLES.map(([r]) => <option key={r}>{r}</option>)}</select>
              </div>
              <div className="sm:col-span-2"><Field as="textarea" rows={5} label="Why this role?" error={errors.message} {...register("message", { required: "Tell us a little about yourself" })} /></div>
              {problem && <p role="alert" className="text-brand sm:col-span-2">{problem}</p>}
              <button className="btn justify-self-start" disabled={isSubmitting}>{isSubmitting ? "Sending" : "Send application"}</button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
