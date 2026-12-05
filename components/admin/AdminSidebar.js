"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useClerk } from "@clerk/nextjs";
import { motion, AnimatePresence } from "motion/react";
import {
  LayoutDashboard,
  MessageSquareText,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Shield,
} from "lucide-react";
import { UserRound } from "lucide-react";

const navItems = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Inquiries", href: "/admin/inquiries", icon: MessageSquareText },
  { name: "User Profile", href: "/admin/user-proile", icon: UserRound },
  { name: "Settings", href: "/admin/settings", icon: Settings },
];

function SidebarContent({
  user,
  initials,
  pathname,
  signingOut,
  onCloseMobile,
  onSignOut,
}) {
  return (
    <div className="flex h-full flex-col justify-between bg-zinc-950 border-r border-accent/20 p-5 font-bio-rhyme">
      <div>
        {/* Brand */}
        <div className="flex items-center justify-between border-b border-accent/20 pb-5">
          <Link href="/admin" className="flex items-center gap-2 group">
            <span className="text-xl font-extrabold tracking-tight text-white group-hover:text-accent transition-colors">
              IronVault
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-accent/15 border border-accent/40 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-accent">
              <Shield size={10} />
              Admin
            </span>
          </Link>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="lg:hidden p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="mt-6 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onCloseMobile}
                className={`relative flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold transition-all duration-200 ${
                  isActive
                    ? "bg-accent text-black shadow-[0_0_20px_rgba(167,228,0,0.2)]"
                    : "text-white/70 hover:bg-white/5 hover:text-white"
                } hover:scale-105 active:scale-95 transition-all duration-200 `}
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom section */}
      <div className="space-y-3 border-t border-white/10 pt-5">
        <Link href={'/admin/user-proile'}>
          <div className="flex items-center gap-3 rounded-xl bg-white/5 border border-white/10 p-3 cursor-pointer">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-black font-bold text-xs">
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-white">
                {user.firstName || user.lastName
                  ? `${user.firstName} ${user.lastName}`.trim()
                  : "Admin"}
              </p>
              <p className="truncate text-xs text-white/50">{user.email}</p>
            </div>
          </div>
        </Link>
        <a
          href="/"
          target="_blank"
          className="flex items-center justify-between rounded-xl border border-white/10 mt-3 px-4 py-2.5 text-xs font-semibold text-white/70 hover:border-accent/40 hover:text-accent transition-colors"
        >
          <span>View Public Site</span>
          <ExternalLink size={14} />
        </a>
        <button
          type="button"
          onClick={onSignOut}
          disabled={signingOut}
          className="w-full flex items-center justify-center gap-2 rounded-xl border border-red-400/25 bg-red-500/10 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-red-300 hover:bg-red-500/20 transition-colors cursor-pointer disabled:opacity-60"
        >
          <LogOut size={14} />
          {signingOut ? "Signing out..." : "Sign Out"}
        </button>
      </div>
    </div>
  );
}

export default function AdminSidebar({ user }) {
  const pathname = usePathname();
  const { signOut } = useClerk();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const handleSignOut = async () => {
    setSigningOut(true);
    await signOut({ redirectUrl: "/admin/sign-in" });
  };

  const initials =
    `${user.firstName?.[0] || ""}${user.lastName?.[0] || ""}`.toUpperCase() ||
    user.email?.[0]?.toUpperCase() ||
    "A";

  return (
    <>
      {/* Mobile top bar */}
      <div className="lg:hidden sticky top-0 z-40 flex items-center justify-between border-b border-accent/20 bg-zinc-950/90 px-4 py-3 backdrop-blur-md font-bio-rhyme">
        <Link href="/admin" className="flex items-center gap-2">
          <span className="text-lg font-extrabold text-white">IronVault</span>
          <span className="rounded-full bg-accent/15 border border-accent/40 px-2 py-0.5 text-[10px] font-bold uppercase text-accent">
            Admin
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open sidebar"
          className="rounded-lg p-2 text-white/80 hover:bg-white/10"
        >
          <Menu size={22} />
        </button>
      </div>

      {/* Desktop fixed sidebar */}
      <aside className="hidden lg:block w-68 shrink-0 h-screen sticky top-0">
        <SidebarContent
          user={user}
          initials={initials}
          pathname={pathname}
          signingOut={signingOut}
          onCloseMobile={() => setMobileOpen(false)}
          onSignOut={handleSignOut}
        />
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              className="relative h-full w-72 max-w-[85vw]"
            >
              <SidebarContent
                user={user}
                initials={initials}
                pathname={pathname}
                signingOut={signingOut}
                onCloseMobile={() => setMobileOpen(false)}
                onSignOut={handleSignOut}
              />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
