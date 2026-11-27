"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import { useEntrance } from "./EntranceContext";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const benefits = [
  {
    title: "Expert Coaching",
    description:
      "Train with coaches who understand how to turn effort into measurable progress.",
  },
  {
    title: "Structured Training",
    description:
      "Every session has a purpose, from building raw strength to improving performance.",
  },
  {
    title: "Built For Progress",
    description:
      "Your training evolves as you get stronger, fitter, and more capable.",
  },
  {
    title: "Real Community",
    description:
      "Train alongside people who expect more from themselves and push you to do the same.",
  },
];

const stats = [
  {
    title: "Members",
    value: "600+",
  },
  {
    title: "Trainers",
    value: "5+",
  },
  {
    title: "Athletes Trained",
    value: "50+",
  },
  {
    title: "Success Rate",
    value: "94%",
  },
];

const WhyChooseUs = () => {
  const sectionRef = useRef(null);
  const { isEntranceComplete } = useEntrance();

  useGSAP(
    () => {
      if (!isEntranceComplete) return;
      // Header animation
      gsap.from("[data-wcu-heading]", {
        scrollTrigger: {
          trigger: "[data-wcu-heading]",
          start: "top 85%",
          once: true,
        },
        x: -80,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
      });

      gsap.from("[data-wcu-text]", {
        scrollTrigger: {
          trigger: "[data-wcu-text]",
          start: "top 85%",
          once: true,
        },
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
      });

      // Benefits cards stagger
      gsap.from("[data-benefit-card]", {
        scrollTrigger: {
          trigger: "[data-benefits-grid]",
          start: "top 85%",
          once: true,
        },
        y: 50,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out",
      });

      // Stats heading
      gsap.from("[data-stats-heading]", {
        scrollTrigger: {
          trigger: "[data-stats-heading]",
          start: "top 85%",
          once: true,
        },
        x: -60,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
      });

      // Stats cards stagger
      gsap.from("[data-stat-card]", {
        scrollTrigger: {
          trigger: "[data-stats-grid]",
          start: "top 85%",
          once: true,
        },
        scale: 0.8,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "back.out(1.4)",
      });
    },
    { scope: sectionRef, dependencies: [isEntranceComplete] },
  );

  return (
    <>
      <section
        ref={sectionRef}
        className="min-h-screen bg-accent px-4 py-20 md:px-8 lg:px-16"
      >
        <div className="info flex flex-col items-start gap-10 border-b border-background/80 pb-10">
          <h2
            data-wcu-heading
            className="text-background text-3xl lg:text-[2.5rem] font-bio-rhyme font-bold"
          >
            Why Choose Us
          </h2>
          <p
            data-wcu-text
            className="text-lg text-background/65 font-bio-rhyme font-medium"
          >
            <b className="text-xl">TRAIN WITH PURPOSE. BUILD WHAT LASTS.</b>
            <br /> <br />
            {`IRONVAULT is built for people who refuse to settle for ordinary. With expert coaching, structured training, and a relentless focus on progress, we help you become stronger, more capable, and harder to break.`}
          </p>
        </div>
        <div className="w-full mt-10 border-b border-background/80 pb-10">
          <h2 className="text-background mb-6 text-2xl lg:text-[2.25rem] font-bio-rhyme font-bold">
            Our Benefits
          </h2>
          <div data-benefits-grid className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => (
              <div key={index}>
                <motion.div
                  data-benefit-card
                  whileHover={{ y: -6, scale: 1.03 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="h-full flex flex-col items-start bg-background/80 gap-2 py-6 px-4 rounded-md cursor-default"
                >
                  <h3 className="text-foreground text-lg font-bio-rhyme font-bold">
                    {index + 1}. {benefit.title}
                  </h3>
                  <p className="text-foreground/75 text-sm font-bio-rhyme font-medium">
                    {benefit.description}
                  </p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10">
          <h2
            data-stats-heading
            className="text-background mb-6 text-2xl lg:text-[2.25rem] font-bio-rhyme font-bold"
          >
            Our Numbers
          </h2>
          <div data-stats-grid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={index}>
                <motion.div
                  data-stat-card
                  whileHover={{ y: -6, scale: 1.03 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="h-full flex flex-col items-start bg-background/80 gap-2 py-6 px-4 rounded-md cursor-default"
                >
                  <h3 className="text-foreground text-4xl font-bio-rhyme font-bold">
                    {stat.value}
                  </h3>
                  <p className="text-foreground/75 text-lg font-bio-rhyme font-medium">
                    {stat.title}
                  </p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default WhyChooseUs;
