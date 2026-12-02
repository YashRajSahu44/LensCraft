"use client";

import { motion } from "framer-motion";
import { Aperture } from "lucide-react";

/**
 * Large peeking camera-lens mascot behind the top-left of the white footer card
 */
function PeekingGiantLensMascot() {
  return (
    <svg
      viewBox="0 0 220 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[115px] w-[170px] sm:h-[145px] sm:w-[215px]"
      aria-hidden="true"
    >
      {/* Flash / antenna tilt */}
      <path
        d="M78 52 L54 10 L68 6 L90 48"
        fill="#171717"
        stroke="#171717"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Round body / lens head */}
      <circle
        cx="112"
        cy="112"
        r="68"
        fill="#7fe04a"
        stroke="#171717"
        strokeWidth="3.5"
      />
      {/* Inner lens highlight arc */}
      <path
        d="M62 96 C68 68, 92 54, 122 56"
        stroke="#ffffff"
        strokeOpacity="0.45"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Two big expressive eyes */}
      <ellipse cx="86" cy="112" rx="18" ry="22" fill="#171717" />
      <ellipse cx="140" cy="112" rx="18" ry="22" fill="#171717" />
      <circle cx="81" cy="104" r="4" fill="#ffffff" fillOpacity="0.85" />
      <circle cx="135" cy="104" r="4" fill="#ffffff" fillOpacity="0.85" />
    </svg>
  );
}

/**
 * Standing mini shutter-buddy mascot on the top edge of the footer card
 */
function StandingBuddyMascot() {
  return (
    <motion.svg
      viewBox="0 0 90 105"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[74px] w-[64px] sm:h-[88px] sm:w-[76px]"
      animate={{ y: [0, -3, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden="true"
    >
      {/* Antenna / shutter release */}
      <path
        d="M45 20 L45 6"
        stroke="#171717"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="45" cy="6" r="4.5" fill="#171717" />
      {/* Arms */}
      <path
        d="M22 44 C12 44, 12 62, 18 72"
        stroke="#171717"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M68 44 C78 44, 78 62, 72 72"
        stroke="#171717"
        strokeWidth="9"
        strokeLinecap="round"
      />
      {/* Legs */}
      <path
        d="M35 66 L35 94 M55 66 L55 94"
        stroke="#171717"
        strokeWidth="9"
        strokeLinecap="round"
      />
      {/* Torso / camera head */}
      <rect
        x="20"
        y="22"
        width="50"
        height="46"
        rx="20"
        fill="#171717"
      />
      {/* Ears / lugs */}
      <circle cx="17" cy="40" r="6" fill="#171717" />
      <circle cx="73" cy="40" r="6" fill="#171717" />
      {/* Eyes */}
      <ellipse cx="36" cy="42" rx="6" ry="5" fill="#ffffff" />
      <ellipse cx="54" cy="42" rx="6" ry="5" fill="#ffffff" />
      <circle cx="37" cy="42" r="2.5" fill="#171717" />
      <circle cx="55" cy="42" r="2.5" fill="#171717" />
      {/* Little grin */}
      <rect x="38" y="53" width="14" height="5" rx="2.5" fill="#ffffff" />
    </motion.svg>
  );
}

/**
 * Sitting dangling-legs lens buddy on the top-right edge of the footer card
 */
function SittingLensBuddyMascot() {
  return (
    <motion.svg
      viewBox="0 0 110 105"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[78px] w-[84px] sm:h-[94px] sm:w-[100px]"
      animate={{ rotate: [-2, 2, -2] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden="true"
    >
      {/* Antenna */}
      <path
        d="M58 24 L65 8"
        stroke="#171717"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Dangling legs */}
      <path
        d="M42 66 L32 88 L22 92"
        stroke="#171717"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M66 66 L70 90 L80 94"
        stroke="#171717"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Wings / arms */}
      <path
        d="M28 46 C12 46, 10 60, 24 64"
        fill="#171717"
        stroke="#171717"
        strokeWidth="2"
      />
      <path
        d="M82 46 C98 46, 100 60, 86 64"
        fill="#171717"
        stroke="#171717"
        strokeWidth="2"
      />
      {/* Round lime body */}
      <circle
        cx="55"
        cy="46"
        r="26"
        fill="#84e252"
        stroke="#171717"
        strokeWidth="2.8"
      />
      {/* Eyes */}
      <circle cx="44" cy="43" r="6" fill="#171717" />
      <circle cx="65" cy="43" r="6" fill="#171717" />
      <circle cx="43" cy="41" r="1.8" fill="#ffffff" />
      <circle cx="64" cy="41" r="1.8" fill="#ffffff" />
      {/* Smile */}
      <path
        d="M50 53 C53 56, 57 56, 60 53"
        stroke="#171717"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </motion.svg>
  );
}

/**
 * Peeking bottom-right smiley mascot
 */
function BottomCornerMascot() {
  return (
    <motion.svg
      viewBox="0 0 110 105"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[84px] w-[88px] sm:h-[104px] sm:w-[108px]"
      animate={{ y: [0, -3, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden="true"
    >
      {/* Top antenna */}
      <path
        d="M62 24 L62 8"
        stroke="#171717"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Body */}
      <path
        d="M20 105 L20 62 C20 35, 40 22, 62 22 C86 22, 102 38, 102 62 L102 105 Z"
        fill="#171717"
      />
      {/* Wide expressive eyes */}
      <ellipse cx="48" cy="56" rx="11" ry="8" fill="#ffffff" />
      <ellipse cx="78" cy="56" rx="11" ry="8" fill="#ffffff" />
      <rect x="46" y="49" width="6" height="14" rx="3" fill="#171717" />
      <rect x="76" y="49" width="6" height="14" rx="3" fill="#171717" />
      {/* Happy grin */}
      <path
        d="M52 72 C58 76, 68 76, 74 72 C74 82, 52 82, 52 72 Z"
        fill="#ffffff"
      />
    </motion.svg>
  );
}

const footerColumns = [
  {
    heading: "For Projects",
    links: [
      { label: "Why LensCraft?", href: "#home" },
      { label: "How It Works", href: "#how-it-works" },
      { label: "Post a Project", href: "#cta" },
      { label: "Help", href: "#cta" },
    ],
  },
  {
    heading: "Discover",
    links: [
      { label: "Photographers", href: "#services" },
      { label: "Video Editors", href: "#services" },
      { label: "Cinematographers", href: "#services" },
      { label: "Motion Designers", href: "#services" },
    ],
  },
  {
    heading: "Social media",
    links: [
      { label: "Instagram", href: "#community" },
      { label: "YouTube", href: "#community" },
      { label: "Twitter", href: "#community" },
      { label: "LinkedIn", href: "#community" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-12 overflow-hidden pt-20 pb-8 sm:pt-28 sm:pb-12">
      {/* Slanted Lime Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 top-10 sm:top-12"
      >
        <div
          className="h-full w-full bg-[var(--primary)]"
          style={{
            clipPath: "polygon(0 0, 100% 14%, 100% 100%, 0 100%)",
          }}
        />
      </div>

      {/* Centered Container with Peeking Mascots + White Card */}
      <div className="relative mx-auto max-w-[1120px] px-4 sm:px-6">
        {/* Top-Left Peeking Giant Mascot */}
        <div className="pointer-events-none absolute -top-[72px] left-10 z-0 sm:-top-[96px] sm:left-16">
          <PeekingGiantLensMascot />
        </div>

        {/* Top-Right Standing & Sitting Mascots */}
        <div className="pointer-events-none absolute -top-[58px] right-16 z-20 flex items-end gap-2 sm:-top-[72px] sm:right-48">
          <StandingBuddyMascot />
          <div className="translate-y-4 sm:translate-y-5">
            <SittingLensBuddyMascot />
          </div>
        </div>

        {/* Floating White Rounded Footer Card */}
        <div className="relative z-10 rounded-2xl bg-[var(--bg-card)] px-7 py-10 shadow-[0_18px_50px_rgba(0,0,0,0.08)] sm:rounded-[20px] sm:px-12 sm:py-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
            {/* Brand Logo Column */}
            <div className="md:col-span-3">
              <a
                href="#home"
                className="inline-flex items-center gap-2 text-[22px] font-extrabold tracking-tight text-[var(--text-primary)]"
              >
                <Aperture className="h-6 w-6 stroke-[2.2] text-[var(--primary)]" />
                <span>LensCraft</span>
              </a>
            </div>

            {/* Three Navigation Columns */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
              {footerColumns.map((col) => (
                <div key={col.heading}>
                  <h3 className="text-[13px] font-semibold text-[var(--text-primary)]">
                    {col.heading}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="text-[13.5px] text-[var(--text-secondary)] transition-colors hover:text-[var(--primary)]"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Right Contact Us Outlined Button */}
            <div className="flex items-start md:col-span-2 md:justify-end">
              <a
                href="#cta"
                className="inline-flex items-center justify-center rounded-xl border border-[var(--ink-color)] px-6 py-3 text-[13.5px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--primary)] hover:bg-[var(--primary)] hover:text-white"
              >
                Contact us
              </a>
            </div>
          </div>

          {/* Bottom Copyright & Help Row */}
          <div className="mt-16 flex flex-col items-start justify-between gap-4 pt-6 text-[12.5px] text-[var(--text-secondary)] sm:mt-20 sm:flex-row sm:items-end">
            <div className="space-y-1">
              <p>© {new Date().getFullYear()} LensCraft — Create Something Worth Remembering</p>
              <p className="text-[var(--text-muted)]">
                Independent Photography &amp; Video Editing Marketplace
              </p>
            </div>

            <div className="flex items-center gap-6 sm:pr-20">
              <a
                href="#cta"
                className="transition-colors hover:text-[var(--primary)]"
              >
                Help &amp; Support
              </a>
            </div>
          </div>
        </div>

        {/* Bottom-Right Peeking Corner Mascot */}
        <div className="pointer-events-none absolute -bottom-2 right-2 z-20 sm:-bottom-3 sm:right-3">
          <BottomCornerMascot />
        </div>
      </div>
    </footer>
  );
}
