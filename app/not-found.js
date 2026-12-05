"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

export default function NotFound() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <main className="relative isolate flex h-dvh w-full flex-col overflow-hidden overscroll-none font-bio-rhyme bg-zinc-950 text-zinc-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute left-1/2 top-1/2 h-128 w-128 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-size-[64px_64px] mask-[radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>

      <header className="relative z-10 flex shrink-0 items-center justify-between px-4 py-4 sm:px-8 sm:py-6 lg:px-16">
        <Link
          href="/"
          className="font-bio-rhyme text-xl font-extrabold tracking-tight sm:text-2xl"
        >
          Iron<span className="text-accent">Vault</span>
        </Link>
        <span className="hidden items-center gap-2 font-bio-rhyme text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 sm:inline-flex">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Strength / Discipline / Performance
        </span>
      </header>

      <section className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-5 sm:px-8 sm:py-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative w-full max-w-3xl text-center"
        >
          <p className="mb-10 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-2 font-bio-rhyme text-xl font-bold uppercase tracking-[0.18em] text-accent">
            <span className="h-3 w-3 mr-2 rounded-full bg-accent" />
            Page not found
          </p>
          <div className="relative -mt-2 sm:-mt-5">
            <h1 className="font-bio-rhyme text-[clamp(1.75rem,5vw,3rem)] font-bold leading-tight tracking-tight">
              The page you are looking for does not exist or has been moved.
            </h1>
            <motion.div
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="mt-8 inline-flex"
            >
              <Link
                href="/"
                className="group inline-flex items-center gap-2 rounded-full border border-accent bg-accent px-6 py-3 font-bio-rhyme font-bold text-zinc-950 transition-colors hover:bg-transparent hover:text-accent"
              >
                <ArrowLeft
                  size={18}
                  className="transition-transform group-hover:-translate-x-1"
                />
                Back to home
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <footer className="relative z-10 shrink-0 border-t border-zinc-800/80 px-4 py-3 text-center font-bio-rhyme text-xs font-medium text-zinc-400 sm:px-8 sm:py-5">
        Built for those who refuse to settle for ordinary.
      </footer>
    </main>
  );
}
