"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ReviewsMarquee from "./ReviewsMarquee";
import { useEntrance } from "./EntranceContext";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const reviews = [
  {
    id: 1,
    name: "Mike Smith",
    review:
      "IronVault has been a game-changer for my fitness journey. It's a place where I can push my limits and achieve my goals, and I couldn't be happier with the results.",
    program: "Strength Training",
  },
  {
    id: 2,
    name: "Sarah Williams",
    review:
      "The coaching is what makes IronVault different. Every workout has a purpose, and I feel stronger and more confident every time I walk out.",
    program: "Performance Training",
  },
  {
    id: 3,
    name: "James Carter",
    review:
      "I came here to get stronger, but I ended up building discipline as well. The atmosphere keeps me motivated and the coaches actually care about your progress.",
    program: "Strength & Conditioning",
  },
  {
    id: 4,
    name: "Emma Davis",
    review:
      "IronVault completely changed the way I approach training. I stopped looking for shortcuts and started enjoying the process of getting better.",
    program: "Personal Training",
  },
];

const Testimonials = () => {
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

      tl.from("[data-testimonials-heading]", {
        x: -80,
        opacity: 0,
        duration: 0.7,
      })
        .from(
          "[data-testimonials-text]",
          {
            y: 30,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.3",
        )
        .from(
          "[data-testimonials-marquee]",
          {
            y: 40,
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
      className="w-full overflow-hidden bg-background px-4 py-20 md:px-8 lg:px-16"
    >
      <div className="info flex flex-col items-start gap-10 border-b border-accent/30 pb-10">
        <h2
          data-testimonials-heading
          className="text-foreground text-3xl lg:text-[2.5rem] font-bio-rhyme font-bold"
        >
          Testimonials
        </h2>
        <p
          data-testimonials-text
          className="text-foreground/65 text-lg font-bio-rhyme font-semibold"
        >
          <b className="text-xl text-foreground/75">WHAT OUR CLIENTS SAY ABOUT US</b>
          <br /> <br />
          {`The work speaks for itself. Hear from people who chose to show up,
            put in the work, and become stronger.`}
        </p>
      </div>
      {/* Reviews */}
      <div data-testimonials-marquee data-speed="1.03" className="mt-10">
        <ReviewsMarquee reviews={reviews} />
      </div>
    </section>
  );
};

export default Testimonials;
