"use client";

export default function ErrorPage({ reset }) {
  return (
    <main className="wrap flex min-h-[70dvh] flex-col justify-center py-16">
      <h1 className="headline max-w-3xl text-5xl">Something went wrong on our side</h1>
      <p className="mt-4 text-lg text-muted">Your connection is fine. Please try the page again.</p>
      <button type="button" className="btn mt-8 self-start" onClick={() => reset()}>Try again</button>
    </main>
  );
}
