"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import Link from "next/link";
import ContactForm from "./ContactForm";
import { ArrowUpRight } from "lucide-react";
import { Clock, MapPin, MailQuestion } from "lucide-react";
import { useEntrance } from "./EntranceContext";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Contact() {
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

      tl.from("[data-contact-heading]", {
        x: -80,
        opacity: 0,
        duration: 0.7,
      })
        .from(
          "[data-contact-text]",
          {
            y: 30,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.3",
        )
        .from(
          "[data-contact-info]",
          {
            x: -50,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.2",
        )
        .from(
          "[data-contact-form]",
          {
            x: 50,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.5",
        );
    },
    { scope: sectionRef, dependencies: [isEntranceComplete] },
  );

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="bg-background px-4 py-20 md:px-8 lg:px-16"
    >
      <div className="flex items-start justify-between w-full">
        <div className="info flex flex-col items-start gap-10 w-full border-b border-accent/50 pb-10">
          <h2
            data-contact-heading
            className="text-foreground text-3xl lg:text-[2.5rem] font-bio-rhyme font-bold"
          >
            Contact Us
          </h2>
          <p
            data-contact-text
            className="text-foreground/65 text-lg font-bio-rhyme font-semibold"
          >
            <b className="text-xl text-accent">{`Let's Crush Some Goals!`}</b>
            <br /> <br />
            {`Ready to transform? Reach out for membership info, class schedules, or personal training inquiries.`}
          </p>
        </div>
      </div>
      <div className="mt-14 flex flex-col gap-10 md:flex-row">
        <div data-contact-info data-speed="0.95" className="lg:w-[45%]">
          <p className="text-foreground/75 text-sm font-bio-rhyme font-semibold">
            <span>
              <b className="text-lg text-accent inline-flex items-center">
                <MailQuestion
                  className="inline-block mr-2"
                  size={20}
                  fill="red"
                  stroke="black"
                />
                {`Email: `}
              </b>
              <motion.span
                whileHover={{ x: 4 }}
                className="inline-flex"
              >
                <Link
                  href="mailto:er.shashankjaiswal@gmail.com"
                  className="text-blue-300/75 group hover:underline ml-2 inline-flex items-center transition-all duration-300 ease-out"
                >
                  er.shashankjaiswal@gmail.com
                  <ArrowUpRight
                    className="inline-block ml-1 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 ease-out"
                    size={20}
                  />
                </Link>
              </motion.span>
            </span>
            <br /> <br />
            <br />
            <span>
              <b className="text-lg text-accent inline-flex items-center">
                <MapPin
                  className="inline-block mr-2"
                  size={20}
                  fill="red"
                  stroke="black"
                />
                {`Location:`}
              </b>
              <br />
              {`42 Iron Street, Fitville, CA 90210`}
            </span>
            <br /> <br /> <br />
            <span>
              <b className="text-lg text-accent inline-flex items-center">
                <Clock
                  className="inline-block mr-2"
                  size={20}
                  fill="gray"
                  stroke="black"
                />
                {`Studio Hours:`}
              </b>
              <br />
              {`Mon–Fri: 5 AM – 10 PM | Sat–Sun: 7 AM – 8 PM`}
            </span>
          </p>
        </div>
        <div
          data-contact-form
          data-speed="1.04"
          className="lg:w-[55%] w-full font-bio-rhyme border-t md:border-t-0 border-accent/50 pt-5 lg:pt-0"
        >
          <h2 className="text-accent text-center text-2xl lg:text-[2.5rem] font-bio-rhyme font-bold">
            Contact Form
          </h2>
          <br />
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
