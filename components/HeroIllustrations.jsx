"use client";

import { motion, useTransform } from "framer-motion";
import { Camera, Film, Sparkles, CheckCircle2, ArrowUpRight } from "lucide-react";

/**
 * Playful hand-drawn smiling viewfinder / prism doodle above the headline
 */
function DoodleCameraMascot() {
  return (
    <motion.svg
      viewBox="0 0 64 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-11 w-13 sm:h-12 sm:w-14"
      animate={{ rotate: [-3, 3, -3], y: [0, -4, 0] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
    >
      {/* Tilted trapezoid camera prism body */}
      <path
        d="M16 14 L44 10 L54 40 L10 42 Z"
        fill="var(--bg-card)"
        stroke="var(--ink-color)"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {/* Top shutter button */}
      <path
        d="M25 12 L25 7 L35 6 L35 11"
        fill="var(--primary)"
        stroke="var(--ink-color)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Cute eyes */}
      <circle cx="26" cy="24" r="2" fill="var(--ink-color)" />
      <circle cx="37" cy="23" r="2" fill="var(--ink-color)" />
      {/* Smile */}
      <path
        d="M24 31 C28 35, 36 34, 40 29"
        stroke="var(--ink-color)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </motion.svg>
  );
}

/**
 * Peeking hand-drawn doodle hand beside top-left card
 */
function DoodlePeekingHand() {
  return (
    <motion.svg
      viewBox="0 0 56 54"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-11 w-11"
      animate={{ rotate: [-6, 4, -6], x: [0, 3, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      <path
        d="M4 22 C12 18, 22 14, 30 16 C36 17, 37 22, 31 24 C36 25, 38 29, 32 31 C36 33, 35 38, 28 38 C22 38, 12 37, 4 35"
        fill="var(--bg-card)"
        stroke="var(--ink-color)"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27 16 C32 10, 39 11, 37 18"
        fill="var(--bg-card)"
        stroke="var(--ink-color)"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </motion.svg>
  );
}

/**
 * Peeking smiley aperture/coin doodle behind bottom-right card
 */
function DoodleSmileyCoin() {
  return (
    <motion.svg
      viewBox="0 0 58 58"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-12 w-12"
      animate={{ rotate: [8, 16, 8], y: [0, -3, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
    >
      <circle
        cx="29"
        cy="29"
        r="24"
        fill="var(--bg-card)"
        stroke="var(--ink-color)"
        strokeWidth="2"
      />
      <circle
        cx="29"
        cy="29"
        r="19"
        stroke="var(--primary)"
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      <circle cx="22" cy="24" r="2" fill="var(--ink-color)" />
      <circle cx="35" cy="24" r="2" fill="var(--ink-color)" />
      <path
        d="M21 33 C25 38, 33 38, 37 33"
        stroke="var(--ink-color)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </motion.svg>
  );
}

/**
 * Floating tactile UI cards & playful hand-drawn doodles around the Hero
 * inspired by clean neo-editorial SaaS/creative showcase cards.
 */
export default function HeroIllustrations({ smoothX, smoothY }) {
  const layer1X = useTransform(smoothX, [-1, 1], [-12, 12]);
  const layer1Y = useTransform(smoothY, [-1, 1], [-10, 10]);

  const layer2X = useTransform(smoothX, [-1, 1], [14, -14]);
  const layer2Y = useTransform(smoothY, [-1, 1], [10, -10]);

  const layer3X = useTransform(smoothX, [-1, 1], [-8, 8]);
  const layer3Y = useTransform(smoothY, [-1, 1], [8, -8]);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* TOP CENTER MASCOT: Smiling Camera Prism Doodle */}
      <motion.div
        style={{ x: layer3X, y: layer3Y }}
        initial={{ opacity: 0, scale: 0.8, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-[86px] left-1/2 -translate-x-1/2 sm:top-[96px]"
      >
        <DoodleCameraMascot />
      </motion.div>

      {/* TOP LEFT CARD: Shoot Booking Card + Peeking Hand */}
      <motion.div
        style={{ x: layer1X, y: layer1Y }}
        initial={{ opacity: 0, x: -24, y: -10, rotate: -3 }}
        animate={{ opacity: 1, x: 0, y: 0, rotate: -2 }}
        transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:block absolute top-[96px] left-[2.5%] xl:left-[8%]"
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="relative"
        >
          {/* Peeking hand-drawn hand */}
          <div className="absolute -left-9 top-10 -z-10">
            <DoodlePeekingHand />
          </div>

          <div className="w-[174px] xl:w-[190px] rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-3.5 shadow-[4px_4px_0px_var(--ink-color)]">
            <div className="flex items-center justify-between text-[11px] font-medium text-[var(--text-muted)]">
              <span>Editorial Shoot</span>
              <span>•••</span>
            </div>
            <p className="mt-0.5 text-[10px] text-[var(--text-muted)]">
              Golden Hour • 85mm
            </p>
            <p className="mt-2 font-serif-editorial text-[22px] font-semibold tracking-tight text-[var(--text-primary)]">
              4:30 PM
            </p>
            <div className="mt-2.5 flex items-center gap-1.5">
              <span className="rounded-full bg-[#fef0d7] px-2.5 py-0.5 text-[10px] font-medium text-[#9a5410]">
                Portrait
              </span>
              <span className="rounded-full bg-[#dcfce7] px-2.5 py-0.5 text-[10px] font-medium text-[#166534]">
                RAW Edit
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* TOP RIGHT CARD: Color Grade / Render Progress Chart Card */}
      <motion.div
        style={{ x: layer2X, y: layer1Y }}
        initial={{ opacity: 0, x: 24, y: -10, rotate: 3 }}
        animate={{ opacity: 1, x: 0, y: 0, rotate: 2 }}
        transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:block absolute top-[100px] right-[2.5%] xl:right-[8%]"
      >
        <motion.div
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 6.8, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          className="w-[180px] xl:w-[196px] rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-3.5 shadow-[4px_4px_0px_var(--ink-color)]"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11.5px] font-semibold text-[var(--text-primary)]">
              Color Grade
            </span>
            <span className="text-[11px] text-[var(--text-muted)]">•••</span>
          </div>
          {/* Lime & Amber Tonal Curve Graph */}
          <svg
            viewBox="0 0 160 54"
            fill="none"
            className="mt-2 h-[52px] w-full overflow-visible"
          >
            <path
              d="M2 50 L28 32 L58 38 L92 18 L124 26 L156 6 L156 50 Z"
              fill="var(--primary)"
              fillOpacity="0.22"
            />
            <path
              d="M2 50 L28 32 L58 38 L92 18 L124 26 L156 6"
              stroke="var(--primary)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="92" cy="18" r="3" fill="var(--bg-card)" stroke="var(--ink-color)" strokeWidth="1.5" />
            <circle cx="156" cy="6" r="3" fill="var(--primary)" stroke="var(--ink-color)" strokeWidth="1.5" />
          </svg>
        </motion.div>
      </motion.div>

      {/* BOTTOM LEFT CARD: Compact Project Status Pill */}
      <motion.div
        style={{ x: layer2X, y: layer2Y }}
        initial={{ opacity: 0, x: -20, y: 16, rotate: 2 }}
        animate={{ opacity: 1, x: 0, y: 0, rotate: -1.5 }}
        transition={{ duration: 0.75, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
        className="hidden sm:block absolute bottom-[72px] left-[3%] md:bottom-[84px] lg:left-[7%] xl:left-[10%]"
      >
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          className="flex items-center gap-3 rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] px-4 py-3 shadow-[3px_3px_0px_var(--ink-color)]"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
            <Film className="h-4 w-4 stroke-[2]" />
          </div>
          <div>
            <p className="text-[12.5px] font-semibold text-[var(--text-primary)]">
              4K Reel Delivery
            </p>
            <p className="text-[10.5px] text-[var(--text-muted)]">
              Exported • 60 fps
            </p>
          </div>
          <CheckCircle2 className="ml-1 h-4 w-4 text-[var(--primary)]" />
        </motion.div>
      </motion.div>

      {/* BOTTOM RIGHT CARD: Featured Creators Card + Peeking Smiley Coin */}
      <motion.div
        style={{ x: layer1X, y: layer2Y }}
        initial={{ opacity: 0, x: 20, y: 16, rotate: -2 }}
        animate={{ opacity: 1, x: 0, y: 0, rotate: 1.5 }}
        transition={{ duration: 0.75, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="hidden sm:block absolute bottom-[52px] right-[3%] md:bottom-[64px] lg:right-[6%] xl:right-[9%]"
      >
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 7.4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="relative"
        >
          {/* Peeking smiley aperture coin */}
          <div className="absolute -top-7 -right-5 -z-10">
            <DoodleSmileyCoin />
          </div>

          <div className="w-[200px] rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-3.5 shadow-[4px_4px_0px_var(--ink-color)]">
            <div className="flex items-center justify-between">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--primary)] text-white">
                <Camera className="h-3.5 w-3.5" />
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--primary-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--primary)]">
                <Sparkles className="h-2.5 w-2.5" /> Top Rated
              </span>
            </div>

            <p className="mt-2.5 text-[12px] font-semibold text-[var(--text-primary)]">
              Available Creators (18)
            </p>
            <p className="mt-0.5 text-[10.5px] text-[var(--text-muted)]">
              Cinematography &amp; Retouching
            </p>

            {/* Mini creator avatar circles + arrow */}
            <div className="mt-3 flex items-center justify-between">
              <div className="flex -space-x-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[var(--bg-card)] bg-[#fde68a] text-[9px] font-bold text-[#78350f]">
                  AK
                </span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[var(--bg-card)] bg-[#bbf7d0] text-[9px] font-bold text-[#14532d]">
                  MR
                </span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[var(--bg-card)] bg-[#bfdbfe] text-[9px] font-bold text-[#1e3a8a]">
                  SL
                </span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[var(--bg-card)] bg-[var(--text-primary)] text-[9px] font-bold text-[var(--bg-card)]">
                  +15
                </span>
              </div>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
