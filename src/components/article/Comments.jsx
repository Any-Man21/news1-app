"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { authClient } from "@/lib/auth-client";

const when = (iso) => new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

export default function Comments({ slug }) {
  const { data: session } = authClient.useSession();
  const [comments, setComments] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async (signal) => {
    try {
      const res = await fetch(`/api/comments?story=${encodeURIComponent(slug)}`, { signal });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setComments(data.comments);
      setLoadError("");
    } catch (e) {
      if (e.name !== "AbortError") setLoadError("Comments are unavailable right now.");
    }
  }, [slug]);

  useEffect(() => {
    const controller = new AbortController();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- state is only set after the request returns
    load(controller.signal);
    return () => controller.abort();
  }, [load]);

  const submit = async (e) => {
    e.preventDefault();
    if (!draft.trim()) return;
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/comments", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ story: slug, body: draft }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setComments((list) => [data.comment, ...(list ?? [])]);
      setDraft("");
    } catch (e) {
      setError(e.message || "Your comment was not posted. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section aria-labelledby="comments-title" className="mt-14">
      <div className="rule mb-3 h-0.5 bg-ink" />
      <h2 id="comments-title" className="section-title mb-5">Comments</h2>
      {session ? (
        <form onSubmit={submit}>
          <label htmlFor="comment" className="mb-2 block text-sm font-semibold">Add your view as {session.user.name}</label>
          <textarea id="comment" rows={3} maxLength={1000} value={draft} onChange={(e) => setDraft(e.target.value)} className="field" />
          <div className="mt-2 flex items-center justify-between gap-4">
            <span className="text-sm text-muted">{1000 - draft.length} characters left</span>
            <button className="btn" disabled={sending || !draft.trim()}>{sending ? "Posting" : "Post comment"}</button>
          </div>
          {error && <p role="alert" className="mt-2 text-brand">{error}</p>}
        </form>
      ) : (
        <p className="text-muted"><Link href={`/login?next=/news/${slug}`} className="font-semibold text-ink underline">Sign in</Link> to join the conversation.</p>
      )}
      <ul className="mt-6 divide-y divide-line">
        <AnimatePresence initial={false}>
          {comments?.map((c) => (
            <motion.li key={c.id} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="overflow-hidden">
              <div className="py-4">
                <p className="text-sm"><strong>{c.name}</strong> <time dateTime={c.createdAt} className="text-muted">{when(c.createdAt)}</time></p>
                <p className="mt-1 whitespace-pre-line break-words leading-relaxed">{c.body}</p>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {loadError && <p className="py-4 text-muted">{loadError} <button type="button" className="font-semibold text-ink underline" onClick={() => load()}>Try again</button></p>}
      {comments?.length === 0 && <p className="py-4 text-muted">No comments yet.</p>}
    </section>
  );
}
