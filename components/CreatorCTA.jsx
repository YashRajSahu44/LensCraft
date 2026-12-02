"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

/**
 * Hand-drawn Portfolio Frame & Film Accent SVG for Creator Community
 */
function SketchPortfolioIcon() {
  return (
    <svg
      viewBox="0 0 120 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="mx-auto mb-8 w-[96px]"
      aria-hidden="true"
    >
      {/* Back tilted frame */}
      <rect
        x="24"
        y="12"
        width="64"
        height="56"
        rx="2"
        transform="rotate(-6 56 40)"
        stroke="var(--ink-color)"
        strokeWidth="1"
        strokeOpacity="0.45"
      />
      {/* Front frame */}
      <rect
        x="30"
        y="16"
        width="66"
        height="58"
        rx="2"
        fill="var(--bg-primary)"
        stroke="var(--ink-color)"
        strokeWidth="1.25"
      />
      <rect
        x="37"
        y="23"
        width="52"
        height="36"
        rx="1"
        stroke="var(--ink-color)"
        strokeWidth="0.95"
      />
      {/* Horizon & sun */}
      <path
        d="M39 53 L52 40 L63 49 L72 41 L87 53"
        stroke="var(--ink-color)"
        strokeWidth="0.95"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="76" cy="32" r="3.5" stroke="var(--primary)" strokeWidth="1.15" />
      {/* Tiny signature line below frame */}
      <path
        d="M44 66 L66 66"
        stroke="var(--ink-color)"
        strokeWidth="0.9"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function CreatorCTA() {
  return (
    <>
      {/* SECTION 3: CREATOR COMMUNITY */}
      <section
        id="community"
        className="relative mx-auto max-w-[920px] border-t border-[var(--border-color)] px-6 py-24 sm:py-32"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[600px] text-center"
        >
          <SketchPortfolioIcon />

          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
            For Freelancers & Studios
          </p>
          <h2 className="mt-4 text-[32px] font-bold tracking-[-0.03em] leading-[1.15] text-[var(--text-primary)] sm:text-[44px]">
            Good Work Deserves{" "}
            <span className="font-serif-editorial font-normal italic text-[var(--primary)]">
              to Be Seen
            </span>
          </h2>
          <p className="mt-5 text-[15.5px] leading-[1.75] text-[var(--text-secondary)]">
            LensCraft is built as a quiet, curated home for independent
            photographers, colorists, editors and directors. Present your
            portfolio without clutter, connect with clients who value craft,
            and take on projects worthy of your lens.
          </p>

          <div className="mt-9 flex justify-center">
            <motion.a
              href="#cta"
              whileHover={{ y: -2, scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className="group inline-flex items-center gap-2.5 rounded-full border border-[var(--primary)] bg-transparent px-7 py-3.5 text-[14px] font-medium text-[var(--primary)] transition-colors hover:bg-[var(--btn-bg)] hover:text-[var(--btn-text)]"
            >
              <span>Join as a Creator</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.a>
          </div>
        </motion.div>
      </section>

      {/* SECTION 4: FINAL CTA */}
      <section
        id="cta"
        className="relative mx-auto max-w-[920px] border-t border-[var(--border-color)] px-6 py-28 sm:py-36"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[640px] text-center"
        >
          <h2 className="text-[36px] font-bold tracking-[-0.035em] leading-[1.1] text-[var(--text-primary)] sm:text-[52px]">
            Have Something in Mind?
          </h2>
          <p className="font-serif-editorial mt-2 text-[34px] font-normal italic tracking-[-0.015em] leading-[1.15] text-[var(--primary)] sm:text-[48px]">
            Let&apos;s make it happen.
          </p>

          <p className="mx-auto mt-6 max-w-[460px] text-[15px] leading-[1.7] text-[var(--text-secondary)]">
            Whether you&apos;re commissioning a campaign or opening your studio
            doors, start your next visual chapter today.
          </p>

          <div className="mt-9 flex justify-center">
            <motion.a
              href="#home"
              whileHover={{ y: -2, scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--btn-bg)] px-8 py-3.5 text-[14px] font-medium text-[var(--btn-text)] shadow-[0_8px_24px_var(--primary-shadow)] transition-colors hover:bg-[var(--btn-hover)]"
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
