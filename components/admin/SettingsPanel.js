"use client";

import { useState } from "react";
import { useClerk } from "@clerk/nextjs";
import { motion } from "motion/react";
import {
  AlertCircle,
  CheckCircle2,
  LoaderCircle,
  LogOut,
  Mail,
  Shield,
  User,
} from "lucide-react";

export default function SettingsPanel({ profile }) {
  const { signOut } = useClerk();
  const [firstName, setFirstName] = useState(profile.firstName || "");
  const [lastName, setLastName] = useState(profile.lastName || "");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const res = await fetch("/api/admin/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, lastName }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Could not update profile.");
      }
      setMessage("Profile updated in Clerk and MongoDB.");
    } catch (err) {
      setError(err.message || "Update failed.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3 font-bio-rhyme">
      {/* Profile Form */}
      <div className="lg:col-span-2 rounded-2xl border border-accent/20 bg-zinc-900/50 p-6 sm:p-8">
        <h2 className="text-lg font-bold text-white">Clerk Profile Settings</h2>
        <p className="text-xs text-white/50 mt-1">
          Changes sync directly to your Clerk account and MongoDB user record.
        </p>

        <form onSubmit={handleSave} className="mt-6 space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="settings-first-name"
                className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-white/75"
              >
                First Name
              </label>
              <div className="flex items-center rounded-xl border border-white/15 bg-black/50 px-4 focus-within:border-accent">
                <User size={16} className="text-white/40 shrink-0" />
                <input
                  id="settings-first-name"
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                  className="w-full bg-transparent py-3 pl-3 text-sm text-white outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="settings-last-name"
                className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-white/75"
              >
                Last Name
              </label>
              <div className="flex items-center rounded-xl border border-white/15 bg-black/50 px-4 focus-within:border-accent">
                <User size={16} className="text-white/40 shrink-0" />
                <input
                  id="settings-last-name"
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                  className="w-full bg-transparent py-3 pl-3 text-sm text-white outline-none"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-white/75">
              Primary Email
            </label>
            <div className="flex items-center rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white/60">
              <Mail size={16} className="mr-3 text-white/40 shrink-0" />
              <span>{profile.email}</span>
            </div>
          </div>

          {message && (
            <div className="flex items-center gap-2 rounded-xl border border-accent/30 bg-accent/10 px-4 py-3 text-xs text-accent">
              <CheckCircle2 size={15} />
              <span>{message}</span>
            </div>
          )}

          {error && (
            <div className="flex items-center gap-2 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">
              <AlertCircle size={15} />
              <span>{error}</span>
            </div>
          )}

          <motion.button
            type="submit"
            disabled={saving}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-xs font-bold uppercase tracking-wider text-black hover:bg-white transition-colors cursor-pointer disabled:opacity-60"
          >
            {saving ? (
              <>
                Saving <LoaderCircle size={15} className="animate-spin" />
              </>
            ) : (
              "Save Changes"
            )}
          </motion.button>
        </form>
      </div>

      {/* Account & Session Metadata */}
      <div className="space-y-6">
        <div className="rounded-2xl border border-accent/20 bg-zinc-900/50 p-6 space-y-4">
          <div className="flex items-center gap-2 text-accent">
            <Shield size={18} />
            <h3 className="text-base font-bold text-white">Account & Security</h3>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between border-b border-white/10 pb-2">
              <span className="text-white/50">Role</span>
              <span className="font-bold uppercase text-accent">
                {profile.role}
              </span>
            </div>
            <div className="flex justify-between border-b border-white/10 pb-2">
              <span className="text-white/50">Total Logins</span>
              <span className="font-bold text-white">{profile.loginCount}</span>
            </div>
            <div className="flex justify-between border-b border-white/10 pb-2">
              <span className="text-white/50">Last Login</span>
              <span className="text-white/80" suppressHydrationWarning>
                {profile.lastLoginAt
                  ? new Date(profile.lastLoginAt).toLocaleString("en-US", {
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : "Active now"}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => signOut({ redirectUrl: "/admin/sign-in" })}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-red-300 hover:bg-red-500/20 transition-colors cursor-pointer"
          >
            <LogOut size={14} />
            Sign Out Session
          </button>
        </div>
      </div>
    </div>
  );
}
