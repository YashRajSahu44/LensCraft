"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Aperture, ArrowLeft, ArrowRight, Moon, Sun, Sparkles } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { login, register, isAuthenticated, loading } = useAuth();
  const [mode, setMode] = useState("signin"); // "signin" | "signup"
  const [role, setRole] = useState("client"); // "client" | "creator"
  const [name, setName] = useState("");
  const [email, setEmail] = useState("maya@lenscraft.studio");
  const [password, setPassword] = useState("••••••••");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  useEffect(() => {
    if (!loading && isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [loading, isAuthenticated, router]);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);
    try {
      if (mode === "signin") {
        await login({ email, password, role });
      } else {
        await register({ name, email, password, role });
      }
    } catch (err) {
      setErrorMsg(
        err?.response?.data?.message || "Unable to sign in. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col justify-between bg-[var(--bg-primary)] px-6 py-8 text-[var(--text-primary)]">
      {/* Top Bar: Back to Home + Theme Toggle */}
      <header className="mx-auto flex w-full max-w-[1040px] items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] px-4 py-2 text-[13px] font-medium text-[var(--text-primary)] shadow-[2px_2px_0px_var(--ink-color)] transition-transform hover:-translate-y-0.5"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to LensCraft</span>
        </Link>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          className="flex h-9 w-9 items-center justify-center rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-[2px_2px_0px_var(--ink-color)] transition-colors hover:bg-[var(--primary-soft)]"
        >
          {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </header>

      {/* Main Centered Split Auth Layout */}
      <main className="mx-auto my-10 grid w-full max-w-[960px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left Editorial Intro */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--primary-soft)] px-3.5 py-1 text-[12px] font-semibold text-[var(--primary)]">
            <Aperture className="h-3.5 w-3.5" />
            <span>LensCraft Studio Access</span>
          </div>

          <h1 className="mt-5 text-[38px] font-bold tracking-[-0.035em] leading-[1.08] sm:text-[50px]">
            Step Inside{" "}
            <span className="font-serif-editorial block font-normal italic text-[var(--primary)]">
              Your Creative Space
            </span>
          </h1>

          <p className="mt-4 max-w-[440px] text-[15px] leading-[1.7] text-[var(--text-secondary)]">
            Manage visual briefs, review 4K proofs, and collaborate directly with
            handpicked photographers, video editors and directors.
          </p>

          {/* Playful Tactile Highlight Card */}
          <div className="mt-8 hidden max-w-[380px] rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-4 shadow-[4px_4px_0px_var(--ink-color)] sm:block">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--primary)] text-white">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-[var(--text-primary)]">
                    1,200+ Curated Creators
                  </p>
                  <p className="text-[11.5px] text-[var(--text-muted)]">
                    Ready for editorial &amp; commercial briefs
                  </p>
                </div>
              </div>
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--primary)]" />
            </div>
          </div>
        </motion.div>

        {/* Right Neo-Editorial Auth Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="rounded-3xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-7 shadow-[6px_6px_0px_var(--ink-color)] sm:p-9">
            {/* Mode Switcher Tabs */}
            <div className="grid grid-cols-2 gap-2 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] p-1">
              <button
                type="button"
                onClick={() => setMode("signin")}
                className={`rounded-full py-2 text-[13px] font-semibold transition-colors ${
                  mode === "signin"
                    ? "bg-[var(--primary)] text-white"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setMode("signup")}
                className={`rounded-full py-2 text-[13px] font-semibold transition-colors ${
                  mode === "signup"
                    ? "bg-[var(--primary)] text-white"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                Create Account
              </button>
            </div>

            <form onSubmit={handleAuth} className="mt-6 space-y-4">
              {/* Role Selector */}
              <div>
                <label className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  I am joining as
                </label>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setRole("client")}
                    className={`rounded-xl border-[1.5px] px-3 py-2.5 text-[13px] font-medium transition-all ${
                      role === "client"
                        ? "border-[var(--ink-color)] bg-[var(--primary-soft)] text-[var(--text-primary)] shadow-[2px_2px_0px_var(--ink-color)]"
                        : "border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--ink-color)]"
                    }`}
                  >
                    Client / Brand
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole("creator")}
                    className={`rounded-xl border-[1.5px] px-3 py-2.5 text-[13px] font-medium transition-all ${
                      role === "creator"
                        ? "border-[var(--ink-color)] bg-[var(--primary-soft)] text-[var(--text-primary)] shadow-[2px_2px_0px_var(--ink-color)]"
                        : "border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--ink-color)]"
                    }`}
                  >
                    Creator / Studio
                  </button>
                </div>
              </div>

              {mode === "signup" && (
                <div>
                  <label
                    htmlFor="name"
                    className="block text-[13px] font-medium text-[var(--text-primary)]"
                  >
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Maya Lin"
                    className="mt-1.5 w-full rounded-xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-4 py-2.5 text-[14px] text-[var(--text-primary)] outline-none focus:border-[var(--primary)]"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="email"
                  className="block text-[13px] font-medium text-[var(--text-primary)]"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@studio.com"
                  className="mt-1.5 w-full rounded-xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-4 py-2.5 text-[14px] text-[var(--text-primary)] outline-none focus:border-[var(--primary)]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-[13px] font-medium text-[var(--text-primary)]"
                  >
                    Password
                  </label>
                  {mode === "signin" && (
                    <span className="text-[12px] text-[var(--primary)]">
                      Demo ready
                    </span>
                  )}
                </div>
                <input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="mt-1.5 w-full rounded-xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-4 py-2.5 text-[14px] text-[var(--text-primary)] outline-none focus:border-[var(--primary)]"
                />
              </div>

              {errorMsg && (
                <p className="rounded-xl border border-red-300 bg-red-50 px-3.5 py-2 text-[12.5px] font-medium text-red-700">
                  {errorMsg}
                </p>
              )}

              <motion.button
                type="submit"
                disabled={submitting}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group mt-2 flex w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--btn-bg)] px-6 py-3.5 text-[14px] font-semibold text-[var(--btn-text)] shadow-[3px_3px_0px_var(--ink-color)] transition-colors hover:bg-[var(--btn-hover)] disabled:opacity-60"
              >
                <span>
                  {submitting
                    ? "Signing in..."
                    : mode === "signin"
                      ? "Sign In to LensCraft"
                      : "Create My Account"}
                </span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </motion.button>
            </form>

            <p className="mt-5 text-center text-[12px] text-[var(--text-muted)]">
              By continuing, you enter the LensCraft workspace preview.
            </p>
          </div>
        </motion.div>
      </main>

      <footer className="mx-auto w-full max-w-[1040px] text-center text-[12px] text-[var(--text-muted)]">
        © {new Date().getFullYear()} LensCraft — Photography &amp; Video Editing Marketplace
      </footer>
    </div>
  );
}
