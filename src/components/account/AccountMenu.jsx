"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function AccountMenu() {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();
  const user = session?.user;

  if (isPending) return <span className="skeleton h-11 w-24" aria-hidden />;
  if (!user) return <Link href="/login" className="btn">Sign in</Link>;

  return (
    <div className="flex items-center gap-2">
      <Link href="/saved" className="flex items-center gap-2 rounded-[2px] px-2 py-1 font-semibold hover:bg-wash" title="Your saved stories">
        <span className="grid size-8 place-items-center rounded-full bg-ink text-sm text-paper" aria-hidden>{user.name?.[0]?.toUpperCase() ?? "?"}</span>
        <span className="max-w-32 truncate text-sm">{user.name}</span>
      </Link>
      <button type="button" className="btn-quiet" onClick={async () => { await authClient.signOut(); router.refresh(); }}>Sign out</button>
    </div>
  );
}
