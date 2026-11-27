"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import TrainerCarousel from "./TrainerCarousel";
import { useEntrance } from "./EntranceContext";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Trainers = () => {
  const sectionRef = useRef(null);
  const { isEntranceComplete } = useEntrance();

  useGSAP(
    () => {
      if (!isEntranceComplete) return;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
        defaults: { ease: "power3.out" },
      });

      tl.from("[data-trainers-heading]", {
        x: -80,
        opacity: 0,
        duration: 0.7,
      })
        .from(
          "[data-trainers-text]",
          {
            y: 30,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.3",
        )
        .from(
          "[data-trainers-carousel]",
          {
            y: 50,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.3",
        );
    },
    { scope: sectionRef, dependencies: [isEntranceComplete] },
  );

  return (
    <section
      ref={sectionRef}
      id="trainers"
      className="w-full overflow-hidden bg-background px-4 py-20 md:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div  className="mb-12 flex flex-col gap-10 border-b border-accent/30 pb-10">
          <h2
            data-trainers-heading
            className="text-3xl lg:text-[2.5rem] font-bio-rhyme font-bold"
          >
            OUR TRAINERS
          </h2>
          <p
            data-trainers-text
            className="text-foreground/65 text-lg font-bio-rhyme font-semibold leading-relaxed"
          >
            Meet the coaches who turn discipline into progress and effort into
            measurable results.
          </p>
        </div>
        <div data-trainers-carousel data-speed="1.03" className="mt-10">
          <TrainerCarousel />
        </div>
      </div>
    </section>
  );
};

export default Trainers;
