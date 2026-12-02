"use client";

import { motion } from "framer-motion";
import { ArrowRight, Camera, CheckCircle2, Star } from "lucide-react";

/**
 * Tactile Creator Portfolio Card Stack for Section 3
 */
function CreatorPortfolioStack() {
  return (
    <div className="relative mx-auto w-full max-w-[380px] py-4">
      {/* Back tilted accent card */}
      <div
        aria-hidden="true"
        className="absolute inset-x-4 top-2 bottom-6 -rotate-3 rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--primary)] shadow-[4px_4px_0px_var(--ink-color)]"
      />

      {/* Front main creator portfolio card */}
      <motion.div
        whileHover={{ y: -4, rotate: 0 }}
        transition={{ type: "spring", stiffness: 280, damping: 22 }}
        className="relative rotate-1 rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-5 shadow-[5px_5px_0px_var(--ink-color)]"
      >
        {/* Creator Profile Header */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-[var(--ink-color)] bg-[#fef0d7] font-serif-editorial text-[16px] font-semibold italic text-[#78350f]">
              ML
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <p className="text-[14px] font-bold text-[var(--text-primary)]">
                  Maya Lin
                </p>
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--primary)]" />
              </div>
              <p className="text-[11.5px] text-[var(--text-muted)]">
                Editorial Photographer • Tokyo
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--ink-color)] bg-[var(--primary-soft)] px-2.5 py-0.5 text-[10.5px] font-semibold text-[var(--primary)]">
            <Star className="h-3 w-3 fill-[var(--primary)] text-[var(--primary)]" />
            4.9
          </span>
        </div>

        {/* Mini 3-Frame Contact Sheet */}
        <div className="mt-5 grid grid-cols-3 gap-2.5">
          {/* Frame 1 */}
          <div className="flex aspect-[4/5] flex-col justify-between rounded-xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] p-2">
            <span className="text-[8px] font-mono text-[var(--text-muted)]">
              01A
            </span>
            <svg viewBox="0 0 60 50" fill="none" className="w-full">
              <path
                d="M6 42 L22 20 L34 32 L44 22 L54 42"
                stroke="var(--ink-color)"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="42" cy="12" r="4" stroke="var(--primary)" strokeWidth="1.6" />
            </svg>
            <span className="h-1 w-6 rounded-full bg-[var(--border-color)]" />
          </div>

          {/* Frame 2 (Lime Highlighted Frame) */}
          <div className="flex aspect-[4/5] flex-col justify-between rounded-xl border-[1.5px] border-[var(--ink-color)] bg-[var(--primary-soft)] p-2">
            <span className="text-[8px] font-mono font-semibold text-[var(--primary)]">
              02A ★
            </span>
            <svg viewBox="0 0 60 50" fill="none" className="w-full">
              <circle
                cx="30"
                cy="20"
                r="8"
                stroke="var(--ink-color)"
                strokeWidth="1.6"
              />
              <path
                d="M14 44 C16 33, 44 33, 46 44"
                stroke="var(--ink-color)"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            <span className="h-1 w-8 rounded-full bg-[var(--primary)]" />
          </div>

          {/* Frame 3 */}
          <div className="flex aspect-[4/5] flex-col justify-between rounded-xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] p-2">
            <span className="text-[8px] font-mono text-[var(--text-muted)]">
              03A
            </span>
            <svg viewBox="0 0 60 50" fill="none" className="w-full">
              <rect
                x="12"
                y="12"
                width="36"
                height="26"
                rx="3"
                stroke="var(--ink-color)"
                strokeWidth="1.5"
              />
              <circle cx="30" cy="25" r="6" stroke="var(--primary)" strokeWidth="1.5" />
            </svg>
            <span className="h-1 w-5 rounded-full bg-[var(--border-color)]" />
          </div>
        </div>

        {/* Bottom Availability Bar */}
        <div className="mt-4 flex items-center justify-between border-t border-[var(--border-color)] pt-3 text-[11.5px]">
          <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-secondary)]">
            <span className="h-2 w-2 rounded-full bg-[var(--primary)]" />
            Available for Booking
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-[var(--text-primary)]">
            <Camera className="h-3.5 w-3.5 text-[var(--primary)]" />
            48 Shoots
          </span>
        </div>
      </motion.div>
    </div>
  );
}

export default function CreatorCTA() {
  return (
    <>
      {/* SECTION 3: CREATOR COMMUNITY */}
      <section
        id="community"
        className="relative mx-auto max-w-[1080px] border-t border-[var(--border-color)] px-6 py-24 sm:py-32"
      >
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left: Editorial Copy & Tactile CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
              For Freelancers &amp; Studios
            </p>
            <h2 className="mt-3 text-[34px] font-bold tracking-[-0.03em] leading-[1.12] text-[var(--text-primary)] sm:text-[46px]">
              Good Work Deserves{" "}
              <span className="font-serif-editorial block font-normal italic text-[var(--primary)] sm:inline">
                to Be Seen
              </span>
            </h2>
            <p className="mt-5 max-w-[500px] text-[15.5px] leading-[1.75] text-[var(--text-secondary)]">
              LensCraft is built as a quiet, curated home for independent
              photographers, colorists, editors and directors. Present your
              portfolio without clutter, connect with clients who value craft,
              and take on projects worthy of your lens.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <motion.a
                href="/login"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="group inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--btn-bg)] px-7 py-3.5 text-[14px] font-semibold text-[var(--btn-text)] shadow-[3px_3px_0px_var(--ink-color)] transition-colors hover:bg-[var(--btn-hover)]"
              >
                <span>Join as a Creator</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </motion.a>

              <div className="flex items-center gap-2.5">
                <div className="flex -space-x-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border-[1.5px] border-[var(--ink-color)] bg-[#fde68a] text-[9px] font-bold text-[#78350f]">
                    AK
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border-[1.5px] border-[var(--ink-color)] bg-[#bbf7d0] text-[9px] font-bold text-[#14532d]">
                    MR
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border-[1.5px] border-[var(--ink-color)] bg-[#bfdbfe] text-[9px] font-bold text-[#1e3a8a]">
                    SL
                  </span>
                </div>
                <span className="text-[12.5px] font-medium text-[var(--text-secondary)]">
                  1,200+ creators
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Tactile Creator Portfolio Card Stack */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <CreatorPortfolioStack />
          </motion.div>
        </div>
      </section>

      {/* SECTION 4: FINAL CTA */}
      <section id="cta" className="relative mx-auto max-w-[1040px] px-6 py-16 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] px-6 py-16 text-center shadow-[6px_6px_0px_var(--ink-color)] sm:px-12 sm:py-20"
        >
          {/* Subtle Viewfinder Corner Brackets */}
          <div className="pointer-events-none absolute top-5 left-5 h-5 w-5 border-t-[1.5px] border-l-[1.5px] border-[var(--primary)]" />
          <div className="pointer-events-none absolute top-5 right-5 h-5 w-5 border-t-[1.5px] border-r-[1.5px] border-[var(--primary)]" />
          <div className="pointer-events-none absolute bottom-5 left-5 h-5 w-5 border-b-[1.5px] border-l-[1.5px] border-[var(--primary)]" />
          <div className="pointer-events-none absolute bottom-5 right-5 h-5 w-5 border-b-[1.5px] border-r-[1.5px] border-[var(--primary)]" />

          <h2 className="text-[34px] font-bold tracking-[-0.035em] leading-[1.1] text-[var(--text-primary)] sm:text-[50px]">
            Have Something in Mind?
          </h2>
          <p className="font-serif-editorial mt-2 text-[32px] font-normal italic tracking-[-0.015em] leading-[1.15] text-[var(--primary)] sm:text-[46px]">
            Let&apos;s make it happen.
          </p>

          <p className="mx-auto mt-5 max-w-[460px] text-[15px] leading-[1.7] text-[var(--text-secondary)]">
            Whether you&apos;re commissioning a campaign or opening your studio
            doors, start your next visual chapter today.
          </p>

          <div className="mt-9 flex justify-center">
            <motion.a
              href="/login"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className="group inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--btn-bg)] px-8 py-3.5 text-[14px] font-semibold text-[var(--btn-text)] shadow-[3px_3px_0px_var(--ink-color)] transition-colors hover:bg-[var(--btn-hover)]"
            >
              <span>Start Creating</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.a>
          </div>
        </motion.div>
      </section>
    </>
  );
}
