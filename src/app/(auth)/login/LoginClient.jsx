"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import Field from "@/components/account/Field";
import PasswordField from "@/components/account/PasswordField";
import SocialSignIn from "@/components/account/SocialSignIn";
import { authClient } from "@/lib/auth-client";

export default function LoginPage({ next }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const [problem, setProblem] = useState("");
  const { data: session } = authClient.useSession();

  const signIn = async ({ email, password }) => {
    setProblem("");
    const { error } = await authClient.signIn.email({ email, password, rememberMe: true, callbackURL: next });
    if (error) setProblem(error.status === 401 ? "That email and password do not match." : "We could not sign you in. Please try again.");
  };

  if (session) {
    return (
      <>
        <h1 className="headline text-4xl">You are signed in</h1>
        <p className="mt-3 text-lg text-muted">Reading as {session.user.name}.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={next} className="btn">Continue reading</Link>
          <button type="button" className="btn-quiet" onClick={() => authClient.signOut()}>Sign out</button>
        </div>
      </>
    );
  }

  return (
    <>
      <h1 className="headline text-4xl md:text-5xl">Sign in</h1>
      <p className="mt-3 text-lg text-muted">Welcome back.</p>
      <form onSubmit={handleSubmit(signIn)} noValidate className="mt-8 space-y-5">
        <Field label="Email address" type="email" autoComplete="email" error={errors.email} {...register("email", { required: "Enter your email address" })} />
        <PasswordField autoComplete="current-password" error={errors.password} {...register("password", { required: "Enter your password" })} />
        {problem && <p role="alert" className="text-brand">{problem}</p>}
        <button className="btn w-full" disabled={isSubmitting}>{isSubmitting ? "Signing in" : "Sign in"}</button>
      </form>
      <SocialSignIn next={next} />
      <p className="mt-8 text-muted">New here? <Link href={`/register?next=${encodeURIComponent(next)}`} className="font-semibold text-ink underline">Create an account</Link></p>
    </>
  );
}
