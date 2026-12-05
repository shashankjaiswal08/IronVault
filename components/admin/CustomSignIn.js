"use client";
import { useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth, useSignIn } from "@clerk/nextjs";
import { motion, AnimatePresence } from "motion/react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  Eye,
  EyeOff,
  KeyRound,
  LoaderCircle,
  Lock,
  Mail,
  ShieldCheck,
} from "lucide-react";

gsap.registerPlugin(useGSAP);

export default function CustomSignIn() {
  const { signIn, errors, fetchStatus } = useSignIn();
  const { isSignedIn } = useAuth();
  const router = useRouter();
  const cardRef = useRef(null);

  const [mode, setMode] = useState("password"); // 'password' | 'email_code' | 'reset_request' | 'reset_verify' | 'reset_password'
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [codeSent, setCodeSent] = useState(false);
  const [localError, setLocalError] = useState("");
  const [isSyncing, setIsSyncing] = useState(false);

  const isLoading = fetchStatus === "fetching" || isSyncing;

  useGSAP(
    () => {
      if (!cardRef.current) return;
      gsap.from(cardRef.current, {
        y: 28,
        opacity: 0,
        duration: 0.65,
        ease: "power3.out",
      });
    },
    { scope: cardRef },
  );

  const finalizeAndSync = async () => {
    setIsSyncing(true);
    try {
      await signIn.finalize({
        navigate: async ({ session, decorateUrl }) => {
          if (session?.currentTask) {
            return;
          }
          try {
            await fetch("/api/admin/sync-user", { method: "POST" });
          } catch (syncErr) {
            console.error("Failed to sync user:", syncErr);
          }

          const url = decorateUrl("/admin");
          if (url.startsWith("http")) {
            window.location.href = url;
          } else {
            router.push(url);
          }
        },
      });
    } finally {
      setIsSyncing(false);
    }
  };

  const handlePasswordSignIn = async (e) => {
    e.preventDefault();
    setLocalError("");

    const { error } = await signIn.password({
      identifier: email.trim(),
      password,
    });

    if (error) {
      setLocalError(error.longMessage || error.message || "Invalid credentials.");
      return;
    }

    if (
      signIn.status === "needs_second_factor" ||
      signIn.status === "needs_client_trust"
    ) {
      await signIn.mfa.sendEmailCode();
      return;
    }

    if (signIn.status === "complete") {
      await finalizeAndSync();
    }
  };

  const handleSendEmailCode = async (e) => {
    e.preventDefault();
    setLocalError("");

    const { error } = await signIn.emailCode.sendCode({
      emailAddress: email.trim(),
    });

    if (error) {
      setLocalError(error.longMessage || error.message || "Could not send code.");
      return;
    }
    setCodeSent(true);
  };

  const handleVerifyEmailCode = async (e) => {
    e.preventDefault();
    setLocalError("");

    const { error } = await signIn.emailCode.verifyCode({ code: code.trim() });
    if (error) {
      setLocalError(error.longMessage || error.message || "Invalid verification code.");
      return;
    }

    if (signIn.status === "complete") {
      await finalizeAndSync();
    }
  };

  const handleMFAVerify = async (e) => {
    e.preventDefault();
    setLocalError("");

    const { error } = await signIn.mfa.verifyEmailCode({ code: code.trim() });
    if (error) {
      setLocalError(error.longMessage || error.message || "Invalid verification code.");
      return;
    }

    if (signIn.status === "complete") {
      await finalizeAndSync();
    }
  };

  const handleOAuth = async (strategy) => {
    setLocalError("");
    const { error } = await signIn.sso({
      strategy,
      redirectUrl: "/admin/sso-complete",
      redirectCallbackUrl: "/admin/sso-callback",
    });
    if (error) {
      setLocalError(error.longMessage || error.message || "OAuth sign-in failed.");
    }
  };

  const handleResetRequest = async (e) => {
    e.preventDefault();
    setLocalError("");
    const { error: createErr } = await signIn.create({
      identifier: email.trim(),
    });
    if (createErr) {
      setLocalError(createErr.longMessage || createErr.message || "Account not found.");
      return;
    }
    const { error } = await signIn.resetPasswordEmailCode.sendCode();
    if (error) {
      setLocalError(error.longMessage || error.message || "Could not send reset code.");
      return;
    }
    setCode("");
    setMode("reset_verify");
  };

  const handleResetVerify = async (e) => {
    e.preventDefault();
    setLocalError("");
    const { error } = await signIn.resetPasswordEmailCode.verifyCode({
      code: code.trim(),
    });
    if (error) {
      setLocalError(error.longMessage || error.message || "Invalid reset code.");
      return;
    }
    setMode("reset_password");
  };

  const handleResetSubmitPassword = async (e) => {
    e.preventDefault();
    setLocalError("");
    const { error } = await signIn.resetPasswordEmailCode.submitPassword({
      password: newPassword,
    });
    if (error) {
      setLocalError(error.longMessage || error.message || "Password reset failed.");
      return;
    }
    if (signIn.status === "complete") {
      await finalizeAndSync();
    }
  };

  const displayError =
    localError ||
    errors?.global?.[0]?.longMessage ||
    errors?.global?.[0]?.message ||
    errors?.fields?.identifier?.message ||
    errors?.fields?.password?.message ||
    errors?.fields?.code?.message ||
    "";

  const inputWrapper =
    "group flex items-center rounded-xl border border-white/15 bg-black/50 px-4 transition-all duration-200 hover:border-white/30 focus-within:border-[#A7E400] focus-within:bg-black/75 focus-within:ring-2 focus-within:ring-[#A7E400]/20";

  if (isSignedIn) {
    router.replace("/admin");
    return null;
  }

  return (
    <div className="relative min-h-screen w-full bg-[#0a0a0a] text-white font-bio-rhyme flex flex-col items-center justify-center px-4 py-12 overflow-hidden">
      {/* Ambient radial glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(167,228,0,0.12),transparent_55%)]" />

      <div ref={cardRef} className="relative z-10 w-full max-w-md">
        {/* Back to public site */}
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/50 hover:text-accent transition-colors"
        >
          <ArrowLeft size={14} />
          Back to IronVault
        </Link>

        <div className="relative overflow-hidden rounded-2xl border border-accent/25 bg-zinc-900/70 p-7 sm:p-9 backdrop-blur-md shadow-[0_25px_70px_-15px_rgba(0,0,0,0.85)]">
          {/* Top accent line */}
          <div className="pointer-events-none absolute top-0 left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-accent to-transparent opacity-85" />

          {/* Header */}
          <div className="mb-8 text-center">
            <p className="text-[11px] uppercase tracking-[0.28em] text-accent font-semibold">
              IronVault Admin
            </p>
            <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {signIn.status === "needs_second_factor" ||
              signIn.status === "needs_client_trust"
                ? "Verify Identity"
                : mode.startsWith("reset")
                  ? "Reset Password"
                  : "Vault Access"}
            </h1>
            <p className="mt-2 text-sm text-white/55">
              {signIn.status === "needs_second_factor" ||
              signIn.status === "needs_client_trust"
                ? "Enter the verification code sent to your email."
                : "Sign in to manage inquiries and monitor performance."}
            </p>
          </div>

          {/* Error banner */}
          <AnimatePresence>
            {displayError && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mb-6 flex items-start gap-2.5 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-xs sm:text-sm text-red-300"
              >
                <AlertCircle size={16} className="mt-0.5 shrink-0" />
                <span>{displayError}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* MFA / Device Trust step */}
          {signIn.status === "needs_second_factor" ||
          signIn.status === "needs_client_trust" ? (
            <form onSubmit={handleMFAVerify} className="space-y-5">
              <div>
                <label
                  htmlFor="mfa-code"
                  className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-white/75"
                >
                  Verification Code
                </label>
                <div className={inputWrapper}>
                  <ShieldCheck
                    size={18}
                    className="shrink-0 text-white/40 group-focus-within:text-accent"
                  />
                  <input
                    id="mfa-code"
                    type="text"
                    inputMode="numeric"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="Enter 6-digit code"
                    required
                    className="w-full bg-transparent py-3.5 pl-3 text-sm text-white outline-none placeholder:text-white/30 tracking-widest"
                  />
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold uppercase tracking-[0.15em] text-black shadow-[0_0_25px_rgba(167,228,0,0.25)] hover:bg-white transition-colors disabled:opacity-60 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    Verifying <LoaderCircle size={18} className="animate-spin" />
                  </>
                ) : (
                  <>
                    Verify & Enter <ArrowUpRight size={18} />
                  </>
                )}
              </motion.button>

              <button
                type="button"
                onClick={() => {
                  signIn.reset();
                  setCode("");
                  setLocalError("");
                }}
                className="w-full text-center text-xs text-white/50 hover:text-accent transition-colors cursor-pointer"
              >
                Start over
              </button>
            </form>
          ) : mode === "reset_request" ? (
            <form onSubmit={handleResetRequest} className="space-y-5">
              <div>
                <label
                  htmlFor="reset-email"
                  className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-white/75"
                >
                  Email Address
                </label>
                <div className={inputWrapper}>
                  <Mail
                    size={18}
                    className="shrink-0 text-white/40 group-focus-within:text-accent"
                  />
                  <input
                    id="reset-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@ironvault.com"
                    required
                    className="w-full bg-transparent py-3.5 pl-3 text-sm text-white outline-none placeholder:text-white/30"
                  />
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold uppercase tracking-[0.15em] text-black hover:bg-white transition-colors disabled:opacity-60 cursor-pointer"
              >
                {isLoading ? (
                  <LoaderCircle size={18} className="animate-spin" />
                ) : (
                  "Send Reset Code"
                )}
              </motion.button>

              <button
                type="button"
                onClick={() => {
                  setMode("password");
                  setLocalError("");
                }}
                className="w-full text-center text-xs text-white/50 hover:text-accent transition-colors cursor-pointer"
              >
                Back to Sign In
              </button>
            </form>
          ) : mode === "reset_verify" ? (
            <form onSubmit={handleResetVerify} className="space-y-5">
              <div>
                <label
                  htmlFor="reset-code"
                  className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-white/75"
                >
                  Reset Code
                </label>
                <div className={inputWrapper}>
                  <KeyRound
                    size={18}
                    className="shrink-0 text-white/40 group-focus-within:text-accent"
                  />
                  <input
                    id="reset-code"
                    type="text"
                    inputMode="numeric"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="Enter 6-digit code"
                    required
                    className="w-full bg-transparent py-3.5 pl-3 text-sm text-white outline-none placeholder:text-white/30 tracking-widest"
                  />
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold uppercase tracking-[0.15em] text-black hover:bg-white transition-colors disabled:opacity-60 cursor-pointer"
              >
                {isLoading ? (
                  <LoaderCircle size={18} className="animate-spin" />
                ) : (
                  "Verify Code"
                )}
              </motion.button>
            </form>
          ) : mode === "reset_password" ? (
            <form onSubmit={handleResetSubmitPassword} className="space-y-5">
              <div>
                <label
                  htmlFor="new-password"
                  className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-white/75"
                >
                  New Password
                </label>
                <div className={inputWrapper}>
                  <Lock
                    size={18}
                    className="shrink-0 text-white/40 group-focus-within:text-accent"
                  />
                  <input
                    id="new-password"
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Minimum 15 characters"
                    required
                    className="w-full bg-transparent py-3.5 pl-3 text-sm text-white outline-none placeholder:text-white/30"
                  />
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold uppercase tracking-[0.15em] text-black hover:bg-white transition-colors disabled:opacity-60 cursor-pointer"
              >
                {isLoading ? (
                  <LoaderCircle size={18} className="animate-spin" />
                ) : (
                  "Update Password"
                )}
              </motion.button>
            </form>
          ) : (
            <>
              {/* OAuth Providers */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <motion.button
                  type="button"
                  disabled={isLoading}
                  onClick={() => handleOAuth("oauth_google")}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-black/45 px-4 py-3 text-xs sm:text-sm font-semibold text-white hover:border-accent/60 hover:bg-black/75 transition-all cursor-pointer disabled:opacity-60"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24">
                    <path
                      fill="#EA4335"
                      d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z"
                    />
                    <path
                      fill="#4285F4"
                      d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.7z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.3 14.8c-.2-.8-.4-1.6-.4-2.5s.2-1.7.4-2.5L1.6 7C.6 9 0 11.2 0 13.5s.6 4.5 1.6 6.5l3.7-2.9z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5l-3.7 2.9C3.5 21.3 7.4 24 12 24z"
                    />
                  </svg>
                  Google
                </motion.button>

                <motion.button
                  type="button"
                  disabled={isLoading}
                  onClick={() => handleOAuth("oauth_apple")}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-black/45 px-4 py-3 text-xs sm:text-sm font-semibold text-white hover:border-accent/60 hover:bg-black/75 transition-all cursor-pointer disabled:opacity-60"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                    <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
                  </svg>
                  Apple
                </motion.button>
              </div>

              <div className="relative my-6 flex items-center justify-center">
                <div className="h-px w-full bg-white/10" />
                <span className="bg-zinc-900 px-3 text-[11px] uppercase tracking-[0.2em] text-white/40">
                  or
                </span>
                <div className="h-px w-full bg-white/10" />
              </div>

              {/* Auth mode tabs */}
              <div className="mb-5 grid grid-cols-2 rounded-xl bg-black/50 p-1 border border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setMode("password");
                    setCodeSent(false);
                    setLocalError("");
                  }}
                  className={`rounded-lg py-2 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    mode === "password"
                      ? "bg-accent text-black"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  Password
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode("email_code");
                    setCodeSent(false);
                    setLocalError("");
                  }}
                  className={`rounded-lg py-2 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    mode === "email_code"
                      ? "bg-accent text-black"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  Email Code
                </button>
              </div>

              {mode === "password" ? (
                <form onSubmit={handlePasswordSignIn} className="space-y-5">
                  <div>
                    <label
                      htmlFor="signin-email"
                      className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-white/75"
                    >
                      Email Address
                    </label>
                    <div className={inputWrapper}>
                      <Mail
                        size={18}
                        className="shrink-0 text-white/40 group-focus-within:text-accent"
                      />
                      <input
                        id="signin-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="admin@ironvault.com"
                        required
                        className="w-full bg-transparent py-3.5 pl-3 text-sm text-white outline-none placeholder:text-white/30"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <label
                        htmlFor="signin-password"
                        className="block text-xs font-semibold uppercase tracking-[0.18em] text-white/75"
                      >
                        Password
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setMode("reset_request");
                          setLocalError("");
                        }}
                        className="text-xs text-accent/80 hover:text-accent transition-colors cursor-pointer"
                      >
                        Forgot?
                      </button>
                    </div>
                    <div className={inputWrapper}>
                      <Lock
                        size={18}
                        className="shrink-0 text-white/40 group-focus-within:text-accent"
                      />
                      <input
                        id="signin-password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="•••••••••••••••"
                        required
                        className="w-full bg-transparent py-3.5 pl-3 text-sm text-white outline-none placeholder:text-white/30"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="text-white/40 hover:text-white transition-colors cursor-pointer"
                      >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isLoading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="group w-full inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold uppercase tracking-[0.15em] text-black shadow-[0_0_25px_rgba(167,228,0,0.25)] hover:bg-white transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    {isLoading ? (
                      <>
                        Authenticating{" "}
                        <LoaderCircle size={18} className="animate-spin" />
                      </>
                    ) : (
                      <>
                        Sign In
                        <ArrowUpRight
                          size={18}
                          className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </>
                    )}
                  </motion.button>
                </form>
              ) : !codeSent ? (
                <form onSubmit={handleSendEmailCode} className="space-y-5">
                  <div>
                    <label
                      htmlFor="otp-email"
                      className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-white/75"
                    >
                      Email Address
                    </label>
                    <div className={inputWrapper}>
                      <Mail
                        size={18}
                        className="shrink-0 text-white/40 group-focus-within:text-accent"
                      />
                      <input
                        id="otp-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="admin@ironvault.com"
                        required
                        className="w-full bg-transparent py-3.5 pl-3 text-sm text-white outline-none placeholder:text-white/30"
                      />
                    </div>
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isLoading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold uppercase tracking-[0.15em] text-black shadow-[0_0_25px_rgba(167,228,0,0.25)] hover:bg-white transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    {isLoading ? (
                      <LoaderCircle size={18} className="animate-spin" />
                    ) : (
                      "Send Login Code"
                    )}
                  </motion.button>
                </form>
              ) : (
                <form onSubmit={handleVerifyEmailCode} className="space-y-5">
                  <div>
                    <label
                      htmlFor="otp-code"
                      className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-white/75"
                    >
                      Email Code
                    </label>
                    <div className={inputWrapper}>
                      <KeyRound
                        size={18}
                        className="shrink-0 text-white/40 group-focus-within:text-accent"
                      />
                      <input
                        id="otp-code"
                        type="text"
                        inputMode="numeric"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        placeholder="Enter 6-digit code"
                        required
                        className="w-full bg-transparent py-3.5 pl-3 text-sm text-white outline-none placeholder:text-white/30 tracking-widest"
                      />
                    </div>
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isLoading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold uppercase tracking-[0.15em] text-black shadow-[0_0_25px_rgba(167,228,0,0.25)] hover:bg-white transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    {isLoading ? (
                      <LoaderCircle size={18} className="animate-spin" />
                    ) : (
                      "Verify & Sign In"
                    )}
                  </motion.button>
                </form>
              )}
            </>
          )}

          {/* Switch to Sign Up */}
          <p className="mt-7 border-t border-white/10 pt-5 text-center text-xs text-white/55">
            Need an account?{" "}
            <Link
              href="/admin/sign-up"
              className="font-semibold text-accent hover:underline underline-offset-4"
            >
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
