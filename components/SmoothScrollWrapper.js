"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { useEntrance } from "./EntranceContext";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export default function SmoothScrollWrapper({ children }) {
  const wrapperRef = useRef(null);
  const smootherRef = useRef(null);
  const { isEntranceComplete } = useEntrance();

  useEffect(() => {
    if (!isEntranceComplete || typeof window === "undefined") return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    smootherRef.current = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: reducedMotion ? 0 : 1.25,
      effects: !reducedMotion,
      smoothTouch: 0.1,
    });

    ScrollTrigger.refresh();

    return () => {
      if (smootherRef.current) {
        smootherRef.current.kill();
        smootherRef.current = null;
      }
    };
  }, [isEntranceComplete]);

  useEffect(() => {
    const handleAnchorClick = (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link || !smootherRef.current) return;

      const href = link.getAttribute("href");
      if (!href) return;

      if (href === "#") {
        event.preventDefault();
        smootherRef.current.scrollTo(0, true);
        return;
      }

      const target = document.querySelector(href);
      if (target) {
        event.preventDefault();
        smootherRef.current.scrollTo(target, true, "top top");
      }
    };

    document.addEventListener("click", handleAnchorClick);
    return () => document.removeEventListener("click", handleAnchorClick);
  }, []);

  return (
    <div id="smooth-wrapper" ref={wrapperRef}>
      <div id="smooth-content">{children}</div>
    </div>
  );
}
