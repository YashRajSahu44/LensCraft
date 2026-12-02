"use client";

import { motion } from "framer-motion";

/**
 * Continuous hand-drawn wavy landscape stretching edge-to-edge across the hero.
 * Layers delicate contour lines with subtle flowing motion, inspired by editorial ink sketches.
 */
export default function WavyLandscape() {
  return (
    <div
      className="pointer-events-none relative w-full overflow-hidden opacity-45 select-none"
      aria-hidden="true"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-[106%] -ml-[3%]"
      >
        <svg
          viewBox="0 0 1440 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="h-[110px] w-full sm:h-[145px] md:h-[180px]"
        >
          {/* Back rolling ridge - subtle secondary contour */}
          <g className="animate-wave-reverse" style={{ transformOrigin: "center" }}>
            <path
              d="M-40 128 C 75 112, 120 48, 200 54 C 275 60, 325 116, 445 124 C 570 132, 680 144, 795 138 C 915 132, 1020 96, 1135 84 C 1225 74, 1295 52, 1365 64 C 1410 72, 1455 96, 1490 105"
              stroke="var(--ink-color)"
              strokeWidth="1.05"
              strokeOpacity="0.65"
              strokeLinecap="round"
            />
            {/* Delicate hill ridge hatching on left crest */}
            <path
              d="M148 76 C 172 64, 194 60, 218 68 C 236 74, 255 90, 282 102"
              stroke="var(--ink-color)"
              strokeWidth="0.85"
              strokeOpacity="0.45"
              strokeLinecap="round"
            />
            <path
              d="M168 82 C 185 75, 202 74, 222 82"
              stroke="var(--ink-color)"
              strokeWidth="0.8"
              strokeOpacity="0.35"
              strokeLinecap="round"
            />
            {/* Delicate ridge hatching on right crest */}
            <path
              d="M1245 78 C 1280 68, 1318 66, 1352 78 C 1372 85, 1388 94, 1405 102"
              stroke="var(--ink-color)"
              strokeWidth="0.85"
              strokeOpacity="0.45"
              strokeLinecap="round"
            />
            <path
              d="M1282 84 C 1306 78, 1330 80, 1350 88"
              stroke="var(--ink-color)"
              strokeWidth="0.8"
              strokeOpacity="0.35"
              strokeLinecap="round"
            />
          </g>

          {/* Midground flowing horizon line */}
          <g className="animate-wave-slow" style={{ transformOrigin: "center" }}>
            <path
              d="M-40 154 C 55 142, 135 102, 225 104 C 310 106, 395 146, 515 144 C 635 142, 745 128, 865 134 C 985 140, 1085 120, 1185 108 C 1275 97, 1365 112, 1490 132"
              stroke="var(--ink-color)"
              strokeWidth="1.25"
              strokeOpacity="0.85"
              strokeLinecap="round"
            />
            {/* Foreground gentle sweep dipping beneath CTA */}
            <path
              d="M-40 172 C 80 158, 170 126, 285 132 C 405 138, 495 168, 635 170 C 775 172, 875 152, 995 142 C 1110 132, 1245 148, 1490 162"
              stroke="var(--primary)"
              strokeWidth="1.25"
              strokeOpacity="0.55"
              strokeLinecap="round"
            />
            {/* Subtle sketchy ground strokes */}
            <path
              d="M342 138 C 362 141, 382 145, 402 147"
              stroke="var(--ink-color)"
              strokeWidth="0.8"
              strokeOpacity="0.35"
              strokeLinecap="round"
            />
            <path
              d="M1040 138 C 1068 134, 1094 132, 1122 130"
              stroke="var(--ink-color)"
              strokeWidth="0.8"
              strokeOpacity="0.35"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </motion.div>
    </div>
  );
}
