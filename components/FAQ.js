"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import FAQAccordion from "./FAQAccordion";
import { useEntrance } from "./EntranceContext";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const faqs = [
  {
    id: 1,
    question: "Is IRONVAULT suitable for beginners?",
    answer:
      "Absolutely. Our training is designed around your current ability level. Whether you're stepping into a gym for the first time or have been training for years, your program can be adapted to meet you where you are.",
  },
  {
    id: 2,
    question: "What training programs do you offer?",
    answer:
      "IRONVAULT focuses on strength training, performance training, conditioning, mobility, and personal coaching. Programs can be adapted around your goals, experience, and training capacity.",
  },
  {
    id: 3,
    question: "Do I need prior gym experience?",
    answer:
      "No. You don't need previous gym experience to get started. Our coaches can guide you through the fundamentals and help you build confidence with proper technique.",
  },
  {
    id: 4,
    question: "How often should I train?",
    answer:
      "Your ideal training frequency depends on your goals, experience, recovery, and schedule. Our coaches can help you establish a sustainable routine that challenges you without sacrificing recovery.",
  },
  {
    id: 5,
    question: "Can I get personal coaching?",
    answer:
      "Yes. Personal coaching is available for members who want more individualized guidance, structured programming, and closer attention to their technique and progress.",
  },
  {
    id: 6,
    question: "How do I get started?",
    answer:
      "Start by sending us an inquiry. Tell us about your goals and what you're looking for, and our team will help you determine the best way to begin your training at IRONVAULT.",
  },
  {
    id: 7,
    question: "Do I need to book a tour in advance?",
    answer: "Walk-ins are welcome, but booking ensures a trainer is available to show you around."
  }
];

const FAQ = () => {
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

      tl.from("[data-faq-heading]", {
        x: -80,
        opacity: 0,
        duration: 0.7,
      })
        .from(
          "[data-faq-subtext]",
          {
            y: 20,
            opacity: 0,
            duration: 0.5,
          },
          "-=0.3",
        )
        .from(
          "[data-faq-accordion]",
          {
            x: -80,
            opacity: 0,
            duration: 0.7,
            stagger: 0.2,
          },
          "-=0.2",
        );
    },
    { scope: sectionRef, dependencies: [isEntranceComplete] },
  );

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="w-full min-h-screen bg-accent px-4 py-20 md:px-8 lg:px-16"
    >
      <div className="info flex flex-col items-start gap-10 border-b border-background/80 pb-10">
        <h2
          data-faq-heading
          className="text-background text-3xl lg:text-[2.5rem] font-bio-rhyme font-bold"
        >
          FAQs
        </h2>
        <p
          data-faq-subtext
          className="text-background/65 text-lg font-bio-rhyme font-semibold"
        >
          <b className="text-xl">
            {`QUESTIONS?`}
            <br />
            {`WE HAVE ANSWERS.`}
          </b>
        </p>
      </div>
      {/* Accordion */}
      <div data-faq-accordion data-speed="1.02" className="mt-10">
        <FAQAccordion faqs={faqs} />
      </div>
    </section>
  );
};

export default FAQ;
