"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useEntrance } from "./EntranceContext";

gsap.registerPlugin(useGSAP);

export default function VaultEntrance() {
  const { isEntranceComplete, markEntranceComplete } = useEntrance();
  const containerRef = useRef(null);

  useEffect(() => {
    if (isEntranceComplete) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isEntranceComplete]);

  useGSAP(
    () => {
      if (!containerRef.current || isEntranceComplete) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.to(containerRef.current, {
          opacity: 0,
          duration: 0.01,
          onComplete: markEntranceComplete,
        });
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: markEntranceComplete,
      });

      // 1. Forge emblem & wordmark entrance
      tl.fromTo(
        "[data-vault-eyebrow]",
        { y: 18, opacity: 0, letterSpacing: "0.5em" },
        { y: 0, opacity: 1, letterSpacing: "0.3em", duration: 0.45 },
      )
        .fromTo(
          "[data-vault-letter]",
          { y: 40, opacity: 0, rotateX: -65 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.45,
            stagger: 0.035,
            ease: "back.out(1.4)",
          },
          "-=0.25",
        )
        // 2. Precision tension bar charges across the seam
        .fromTo(
          "[data-vault-bar]",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.55, ease: "power2.inOut" },
          "-=0.15",
        )
        // 3. Lockup clears & laser seam flashes across full width
        .to("[data-vault-center]", {
          scale: 1.06,
          opacity: 0,
          duration: 0.3,
          ease: "power2.in",
        })
        .fromTo(
          "[data-vault-seam]",
          { scaleX: 0.25, opacity: 0.9 },
          { scaleX: 1, opacity: 1, duration: 0.28, ease: "power3.out" },
          "-=0.15",
        )
        // 4. Heavy vault doors split open to reveal the site
        .to("[data-vault-seam]", {
          opacity: 0,
          duration: 0.2,
        })
        .to(
          "[data-vault-door-top]",
          {
            yPercent: -100,
            duration: 0.7,
            ease: "power4.inOut",
          },
          "<",
        )
        .to(
          "[data-vault-door-bottom]",
          {
            yPercent: 100,
            duration: 0.7,
            ease: "power4.inOut",
          },
          "<",
        );
    },
    { scope: containerRef },
  );

  if (isEntranceComplete) return null;

  const brandLetters = "IRONVAULT".split("");

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] pointer-events-auto flex flex-col justify-between overflow-hidden select-none"
    >
      {/* Top Vault Door */}
      <div
        data-vault-door-top
        className="relative h-1/2 w-full bg-[#0a0a0a] border-b border-accent/25 flex items-end justify-center overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(167,228,0,0.10),transparent_65%)]" />
      </div>

      {/* Bottom Vault Door */}
      <div
        data-vault-door-bottom
        className="relative h-1/2 w-full bg-[#0a0a0a] border-t border-accent/25 flex items-start justify-center overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(167,228,0,0.08),transparent_65%)]" />
      </div>

      {/* Horizontal Laser Seam */}
      <div
        data-vault-seam
        className="pointer-events-none absolute top-1/2 left-0 right-0 -translate-y-1/2 h-[2px] bg-accent shadow-[0_0_24px_4px_rgba(167,228,0,0.6)] origin-center opacity-0"
      />

      {/* Center Lockup */}
      <div
        data-vault-center
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4"
      >
        <p
          data-vault-eyebrow
          className="text-accent text-[10px] sm:text-xs font-bio-rhyme font-semibold uppercase tracking-[0.3em] mb-3 opacity-0"
        >
          Strength • Discipline • Performance
        </p>

        <div
          className="flex items-center justify-center font-bio-rhyme font-extrabold text-4xl sm:text-6xl md:text-7xl tracking-tight text-white"
          style={{ perspective: "600px" }}
        >
          {brandLetters.map((char, idx) => (
            <span
              key={idx}
              data-vault-letter
              className={`inline-block opacity-0 ${idx >= 4 ? "text-accent" : "text-white"}`}
            >
              {char}
            </span>
          ))}
        </div>

        {/* Tension Bar */}
        <div className="mt-5 h-[3px] w-48 sm:w-64 bg-white/10 rounded-full overflow-hidden">
          <div
            data-vault-bar
            className="h-full w-full bg-accent origin-left scale-x-0 shadow-[0_0_12px_rgba(167,228,0,0.8)]"
          />
        </div>
      </div>
    </div>
  );
}
