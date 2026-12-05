"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEntrance } from "./EntranceContext";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const footerLinks = [
  {
    category: "Quick Links",
    links: [
      { name: "Home", href: "#" },
      { name: "About Us", href: "#about" },
      { name: "Our Trainers", href: "#trainers" },
      { name: "FAQs", href: "#faqs" },
      { name: "Contact Us", href: "#contact" },
    ],
  },
  {
    category: "Follow Us On",
    links: [
      { name: "Facebook", href: "#" },
      { name: "Twitter", href: "#" },
      { name: "Instagram", href: "#" },
      { name: "YouTube", href: "#" },
    ],
  },
];

const currentYear = new Date().getFullYear();

const CTA_Footer = () => {
  const ctaRef = useRef(null);
  const footerRef = useRef(null);
  const { isEntranceComplete } = useEntrance();

  useGSAP(
    () => {
      if (!isEntranceComplete) return;
      gsap.from("[data-cta-box]", {
        scrollTrigger: {
          trigger: ctaRef.current,
          start: "top 85%",
          once: true,
        },
        y: 40,
        scale: 0.97,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });
    },
    { scope: ctaRef, dependencies: [isEntranceComplete] },
  );

  useGSAP(
    () => {
      if (!isEntranceComplete) return;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 95%",
          once: true,
        },
        defaults: { ease: "power3.out" },
      });

      tl.from("[data-footer-brand]", {
        x: -40,
        opacity: 0,
        duration: 0.6,
      })
        .from(
          "[data-footer-desc]",
          {
            y: 20,
            opacity: 0,
            duration: 0.5,
          },
          "-=0.3",
        )
        .from(
          "[data-footer-link-group]",
          {
            y: 25,
            opacity: 0,
            duration: 0.5,
            stagger: 0.12,
          },
          "-=0.2",
        )
        .from(
          "[data-footer-copyright]",
          {
            opacity: 0,
            duration: 0.5,
          },
          "-=0.2",
        )
        // .from(
        //   "[data-footer-wordmark]",
        //   {
        //     y: 60,
        //     opacity: 0,
        //     duration: 0.8,
        //     ease: "power3.out",
        //   },
        //   "-=0.3",
        // );
    },
    { scope: footerRef, dependencies: [isEntranceComplete] },
  );

  return (
    <>
      <section
        ref={ctaRef}
        className="bg-accent font-bio-rhyme px-4 py-20 md:px-8 lg:px-16"
      >
        <motion.div
          data-cta-box
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="cta bg-background flex flex-col lg:flex-row items-center justify-between rounded-xl px-4 py-8 lg:p-10"
        >
          <div className="flex flex-col items-start gap-4 lg:w-2/3 mb-5 lg:mb-0">
            <h2 className="text-foreground text-3xl lg:text-[2rem] font-bio-rhyme font-bold">
              Ready to get started?
            </h2>
            <p className="text-foreground/65 font-bio-rhyme font-semibold">
              {`Become a member and take the first step towards a stronger, more confident you.`}
            </p>
          </div>
          <motion.div
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.93 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <Link
              href="#contact"
              className="bg-background text-lg hover:bg-accent hover:text-background transition-all duration-300 ease-in-out group text-foreground border border-zinc-500 font-bio-rhyme font-semibold px-6 py-3 rounded-full inline-flex items-center justify-center gap-2"
            >
              Join Now
              <ArrowUpRight
                size={20}
                className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-300 ease-in-out"
              />
            </Link>
          </motion.div>
        </motion.div>
      </section>
      <footer
        ref={footerRef}
        className="bg-background font-bio-rhyme overflow-hidden"
      >
        <div className="px-4 pt-20 md:px-8 lg:px-16">
          <div className="flex flex-col lg:flex-row lg:items-center justify-start gap-4 lg:gap-12 border-b border-accent/50 pb-10">
            <h2
              data-footer-brand
              className="text-accent text-3xl lg:text-[2.5rem] font-bio-rhyme font-bold"
            >
              IronVault
            </h2>
            <p
              data-footer-desc
              className="text-foreground/65 text-sm font-bio-rhyme font-semibold"
            >
              {`IronVault is built for people who refuse to settle for ordinary. We believe strength is more than what you can lift.`}
            </p>
          </div>
          <div className="footer-links mt-10 flex items-start justify-start gap-10 lg:gap-30 flex-wrap">
            {footerLinks.map((section) => (
              <div
                key={section.category}
                data-footer-link-group
                className="flex flex-col items-start gap-4 text-foreground"
              >
                <h3 className="text-foreground text-lg lg:text-2xl font-bio-rhyme font-bold">
                  {section.category}
                </h3>
                <ul className="flex flex-col items-start gap-2 -mt-1">
                  {section.links.map((link) => (
                    <motion.li
                      key={link.name}
                      whileHover={{ x: 6 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="group flex items-center justify-center text-foreground/65 text-sm lg:text-lg font-bio-rhyme font-semibold cursor-pointer"
                    >
                      <Link
                        href={link.href}
                        className="group-hover:text-accent group-hover:underline group-hover:underline-offset-2 transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                      {section.category === "Follow Us On" && (
                        <ArrowUpRight
                          size={16}
                          className="opacity-0 ml-1 group-hover:opacity-100 delay-75 text-accent group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-200 ease-in-out"
                        />
                      )}
                    </motion.li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
        {/* Full-width bottom display wordmark */}
        <div
          data-footer-wordmark
          aria-hidden="true"
          className="w-full overflow-hidden select-none pt-8"
        >
          <p className="w-full text-center font-bio-rhyme font-extrabold tracking-tighter leading-[0.82] text-[18vw] whitespace-nowrap bg-linear-to-b from-foreground/40 via-foreground/30 to-foreground/20 bg-clip-text text-transparent">
            {['I', 'r', 'o', 'n', 'V', 'a', 'u', 'l', 't'].map((letter, index) => {
              return (
                <motion.span
                  key={index}
                  initial={{ y: '0' }}
                  onHoverStart={{ y: -10 , color: '#FACC15' }} // Change color on hover
                  onHoverEnd={{ y: '0', color: '#000000' }} // Reset color on hover end
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                >
                  {letter}
                </motion.span>
              );
            })}
          </p>
        </div>
          <p
            data-footer-copyright
            className="mt-10 py-5 border-t border-accent/50 text-center text-foreground/65 text-sm font-bio-rhyme font-semibold"
          >
            {`© ${currentYear} IronVault. All rights reserved.`}
          </p>
        </div>
      </footer>
    </>
  );
};

export default CTA_Footer;
