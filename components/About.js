"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ImagesGrid from "./ImagesGrid";
import { useEntrance } from "./EntranceContext";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const About = () => {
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

      tl.from("[data-about-heading]", {
        x: -60,
        opacity: 0,
        duration: 0.7,
      }).from(
        "[data-about-text]",
        {
          y: 30,
          opacity: 0,
          duration: 0.7,
        },
        "-=0.3",
      );
    },
    { scope: sectionRef, dependencies: [isEntranceComplete] },
  );

  return (
    <>
      <section
        ref={sectionRef}
        id="about"
        className="min-h-screen w-full bg-accent px-4 py-20 md:px-8 lg:px-16"
      >
        <div className="info flex flex-col items-start gap-10 border-b border-background/80 pb-10">
          <h2
            data-about-heading
            className="text-background text-3xl lg:text-[2.5rem] font-bio-rhyme font-bold"
          >
            About Us
          </h2>
          <p
            data-about-text
            className="text-background/65 text-lg font-bio-rhyme font-semibold"
          >
            {`IRONVAULT is built for people who refuse to settle for ordinary.`}
            <br /> <br />
            {` We believe strength is more than what you can lift. It's the discipline
            to show up, the courage to push beyond your limits, and the
            resilience to keep going when it gets hard.`}
            <br /> <br />
            {` From focused training sessions to expert coaching and a community that pushes you forward,
            every part of IRONVAULT is designed to make you stronger — inside
            and out.`}
          </p>
        </div>
        <div className="mt-10">
          <ImagesGrid />
        </div>
      </section>
    </>
  );
};

export default About;
