"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import Field from "@/components/account/Field";
import PasswordField from "@/components/account/PasswordField";
import SocialSignIn from "@/components/account/SocialSignIn";
import { authClient } from "@/lib/auth-client";

export default function RegisterPage({ next }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const [problem, setProblem] = useState("");
  const router = useRouter();

  const signUp = async ({ fullName, email, password, photoUrl }) => {
    setProblem("");
    const { error } = await authClient.signUp.email({ name: fullName, email, password, image: photoUrl || undefined });
    if (error) return setProblem(error.message || "We could not create your account. Please try again.");
    router.push(next);
    router.refresh();
  };

  return (
    <>
      <h1 className="headline text-4xl md:text-5xl">Create your account</h1>
      <p className="mt-3 text-lg text-muted">{next.startsWith("/news/") ? "Create a free account to read this story." : "Read every story and join the conversation."}</p>
      <form onSubmit={handleSubmit(signUp)} noValidate className="mt-8 space-y-5">
        <Field label="Full name" autoComplete="name" error={errors.fullName} {...register("fullName", { required: "Enter your name" })} />
        <Field label="Email address" type="email" autoComplete="email" error={errors.email} {...register("email", { required: "Enter your email address" })} />
        <PasswordField autoComplete="new-password" hint="At least 8 characters" error={errors.password} {...register("password", { required: "Choose a password", minLength: { value: 8, message: "Use at least 8 characters" } })} />
        <Field label="Photo link (optional)" type="url" autoComplete="photo" placeholder="https://" error={errors.photoUrl} {...register("photoUrl", { pattern: { value: /^https:\/\/\S+$/, message: "Use a link that starts with https://" } })} />
        <div>
          <label className="flex cursor-pointer items-center gap-3">
            <input type="checkbox" className="size-5 accent-dragon" {...register("terms", { required: "Please accept to continue" })} />
            I agree to the reader terms
          </label>
          {errors.terms && <p className="mt-1.5 text-sm text-brand">{errors.terms.message}</p>}
        </div>
        {problem && <p role="alert" className="text-brand">{problem}</p>}
        <button className="btn w-full" disabled={isSubmitting}>{isSubmitting ? "Creating account" : "Create account"}</button>
      </form>
      <SocialSignIn next={next} />
      <p className="mt-8 text-muted">Already have an account? <Link href={`/login?next=${encodeURIComponent(next)}`} className="font-semibold text-ink underline">Sign in</Link></p>
    </>
  );
}
