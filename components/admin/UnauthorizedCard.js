'use client'
import Link from "next/link";
import { useClerk } from "@clerk/nextjs";
import { ShieldAlert, LogOut, ArrowLeft } from "lucide-react";

export default function UnauthorizedCard({ email }) {
  const { signOut } = useClerk();

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-bio-rhyme flex items-center justify-center px-4">
      <div className="max-w-md w-full rounded-2xl border border-red-500/30 bg-zinc-900/70 p-8 text-center shadow-2xl">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-500/15 text-red-400">
          <ShieldAlert size={28} />
        </div>
        <h1 className="text-2xl font-bold">Access Restricted</h1>
        <p className="mt-2 text-sm text-white/60">
          The account <span className="text-white font-semibold">{email}</span>{" "}
          does not have admin privileges for IronVault.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:border-accent hover:text-accent transition-colors"
          >
            <ArrowLeft size={14} />
            Back Home
          </Link>
          <button
            type="button"
            onClick={() => signOut({ redirectUrl: "/admin/sign-in" })}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black hover:bg-white transition-colors cursor-pointer"
          >
            <LogOut size={14} />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
