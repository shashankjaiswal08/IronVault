"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  LoaderCircle,
  Mail,
  MessageSquare,
  User,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { inquirySchema } from "@/schemas/inquirySchema";
import { useEntrance } from "./EntranceContext";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function ContactForm() {
  const [serverMessage, setServerMessage] = useState("");
  const [serverError, setServerError] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const formRef = useRef(null);
  const { isEntranceComplete } = useEntrance();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(inquirySchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  useGSAP(
    () => {
      if (!isEntranceComplete) return;

      gsap.from("[data-form-field]", {
        scrollTrigger: {
          trigger: formRef.current,
          start: "top 85%",
          once: true,
        },
        y: 24,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "power3.out",
      });

      gsap.from("[data-form-submit]", {
        scrollTrigger: {
          trigger: formRef.current,
          start: "top 85%",
          once: true,
        },
        y: 16,
        opacity: 0,
        duration: 0.5,
        ease: "power3.out",
      });
    },
    { scope: formRef, dependencies: [isEntranceComplete] },
  );

  const onSubmit = async (values) => {
    setServerMessage("");
    setServerError("");
    setEmailSent(false);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to submit your inquiry.");
      }

      setServerMessage(result.message);
      setEmailSent(result.emailSent);

      reset();
    } catch (error) {
      setServerError(
        error.message || "Something went wrong. Please try again.",
      );
    }
  };

  const getFieldWrapperClasses = (hasError) =>
    `group relative flex items-center rounded-xl border bg-black/45 px-4 transition-all duration-200 focus-within:bg-black/75 ${
      hasError
        ? "border-red-400/70 focus-within:border-red-400 focus-within:ring-2 focus-within:ring-red-400/20"
        : "border-white/15 hover:border-white/30 focus-within:border-[#A7E400] focus-within:ring-2 focus-within:ring-[#A7E400]/20"
    }`;

  const inputClasses =
    "w-full bg-transparent py-3.5 pl-3 text-sm sm:text-base text-white outline-none placeholder:text-white/30";

  return (
    <div className="relative overflow-hidden rounded-2xl border border-accent/25 bg-zinc-900/60 p-6 sm:p-8 lg:p-10 backdrop-blur-md shadow-[0_20px_60px_-15px_rgba(0,0,0,0.75)]">
      {/* Top accent highlight */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent opacity-80" />

      <form
        ref={formRef}
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="w-full space-y-6"
      >
        {/* Full name */}
        <div data-form-field>
          <label
            htmlFor="name"
            className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-foreground/80"
          >
            Full Name
          </label>

          <div className={getFieldWrapperClasses(Boolean(errors.name))}>
            <User
              size={18}
              className="shrink-0 text-white/40 transition-colors duration-200 group-focus-within:text-[#A7E400]"
            />
            <input
              id="name"
              type="text"
              autoComplete="name"
              placeholder="John Doe"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              {...register("name")}
              className={inputClasses}
            />
          </div>

          <AnimatePresence>
            {errors.name && (
              <motion.p
                id="name-error"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mt-2 flex items-center gap-1.5 text-xs sm:text-sm text-red-400"
              >
                <AlertCircle size={14} className="shrink-0" />
                {errors.name.message}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Email */}
        <div data-form-field>
          <label
            htmlFor="email"
            className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-foreground/80"
          >
            Email Address
          </label>

          <div className={getFieldWrapperClasses(Boolean(errors.email))}>
            <Mail
              size={18}
              className="shrink-0 text-white/40 transition-colors duration-200 group-focus-within:text-[#A7E400]"
            />
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              {...register("email")}
              className={inputClasses}
            />
          </div>

          <AnimatePresence>
            {errors.email && (
              <motion.p
                id="email-error"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mt-2 flex items-center gap-1.5 text-xs sm:text-sm text-red-400"
              >
                <AlertCircle size={14} className="shrink-0" />
                {errors.email.message}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Message */}
        <div data-form-field>
          <label
            htmlFor="message"
            className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-foreground/80"
          >
            Your Message
          </label>

          <div
            className={`${getFieldWrapperClasses(Boolean(errors.message))} items-start`}
          >
            <MessageSquare
              size={18}
              className="mt-4 shrink-0 text-white/40 transition-colors duration-200 group-focus-within:text-[#A7E400]"
            />
            <textarea
              id="message"
              rows={4}
              placeholder="Tell us about your fitness goals..."
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
              {...register("message")}
              className={`${inputClasses} resize-y min-h-[120px] focus:outline-none`}
            />
          </div>

          <AnimatePresence>
            {errors.message && (
              <motion.p
                id="message-error"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mt-2 flex items-center gap-1.5 text-xs sm:text-sm text-red-400"
              >
                <AlertCircle size={14} className="shrink-0" />
                {errors.message.message}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Response messages */}
        <div aria-live="polite" aria-atomic="true">
          <AnimatePresence>
            {serverMessage && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm ${
                  emailSent
                    ? "border-[#A7E400]/30 bg-[#A7E400]/10 text-[#A7E400]"
                    : "border-amber-400/30 bg-amber-400/10 text-amber-300"
                }`}
              >
                <CheckCircle2 size={18} className="shrink-0" />
                <p>{serverMessage}</p>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {serverError && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className="flex items-center gap-3 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300"
              >
                <AlertCircle size={18} className="shrink-0" />
                <p>{serverError}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Submit button */}
        <div className="pt-2">
          <motion.button
            data-form-submit
            type="submit"
            disabled={isSubmitting}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-full bg-[#A7E400] px-8 py-4 text-sm font-bold uppercase tracking-[0.15em] text-black shadow-[0_0_25px_rgba(167,228,0,0.25)] transition-colors duration-200 hover:bg-white hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                SENDING
                <LoaderCircle size={18} className="animate-spin" />
              </>
            ) : (
              <>
                SEND INQUIRY
                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </>
            )}
          </motion.button>
        </div>
      </form>
    </div>
  );
}
