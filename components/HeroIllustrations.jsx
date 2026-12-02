"use client";

import { motion, useTransform } from "framer-motion";

/**
 * Hand-drawn DSLR Camera SVG (Top-Left Hero)
 * Thin, imperfect editorial ink strokes with subtle lens reflection and strap lugs.
 */
function SketchDSLR({ className = "" }) {
  return (
    <svg
      viewBox="0 0 180 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Camera Body */}
      <path
        d="M28 52 C28 46, 32 43, 38 43 L56 42 L66 28 C68 25, 72 24, 76 24 L106 24 C110 24, 114 26, 116 29 L124 42 L144 43 C150 43, 154 47, 154 53 L154 106 C154 112, 150 116, 144 116 L38 116 C32 116, 28 112, 28 106 Z"
        fill="var(--bg-primary)"
        stroke="var(--ink-color)"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Hand-drawn inner contour edge on grip */}
      <path
        d="M44 45 C46 66, 46 92, 44 114"
        stroke="var(--ink-color)"
        strokeWidth="0.9"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
      {/* Top Shutter & Mode Dials */}
      <path
        d="M37 42 L37 37 C37 35, 39 34, 42 34 L50 34 C52 34, 54 35, 54 37 L54 42"
        fill="var(--bg-primary)"
        stroke="var(--ink-color)"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M128 42 L128 36 C128 34, 131 33, 136 33 L143 33 C146 33, 148 35, 148 37 L148 42"
        fill="var(--bg-primary)"
        stroke="var(--ink-color)"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      {/* Dial knurling ticks */}
      <path
        d="M133 34 L133 39 M138 34 L138 39 M143 34 L143 39"
        stroke="var(--ink-color)"
        strokeWidth="0.85"
        strokeLinecap="round"
      />
      {/* Hot shoe & Pentaprism line */}
      <path
        d="M78 24 L78 20 L104 20 L104 24"
        stroke="var(--ink-color)"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M68 35 C78 33, 102 33, 114 35"
        stroke="var(--ink-color)"
        strokeWidth="0.9"
        strokeOpacity="0.6"
        strokeLinecap="round"
      />
      {/* Strap lugs */}
      <circle cx="24" cy="57" r="3" stroke="var(--ink-color)" strokeWidth="1.1" />
      <circle cx="158" cy="57" r="3" stroke="var(--ink-color)" strokeWidth="1.1" />
      {/* Small focus assist light */}
      <circle cx="136" cy="56" r="2.5" stroke="var(--ink-color)" strokeWidth="1.05" />

      {/* Outer Lens Barrel */}
      <circle
        cx="93"
        cy="80"
        r="27"
        fill="var(--bg-primary)"
        stroke="var(--ink-color)"
        strokeWidth="1.35"
      />
      {/* Inner Lens Ring */}
      <circle
        cx="93"
        cy="80"
        r="20.5"
        stroke="var(--ink-color)"
        strokeWidth="1.05"
        strokeDasharray="3 2"
      />
      {/* Glass Element */}
      <circle cx="93" cy="80" r="14.5" stroke="var(--ink-color)" strokeWidth="1.2" />
      <circle cx="93" cy="80" r="7" stroke="var(--ink-color)" strokeWidth="0.95" />
      {/* Sketch glass reflection arcs */}
      <path
        d="M84 72 C86 68, 91 66, 96 67"
        stroke="var(--ink-color)"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M99 88 C101 86, 102 84, 103 81"
        stroke="var(--ink-color)"
        strokeWidth="0.9"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Sketch Cloud (Top-Left decorative)
 */
function SketchCloud({ className = "" }) {
  return (
    <svg
      viewBox="0 0 130 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M22 54 C11 54, 6 46, 8 38 C10 30, 18 27, 25 29 C28 16, 40 9, 54 11 C64 12, 72 19, 75 27 C80 22, 90 21, 97 26 C103 30, 105 37, 104 42 C112 42, 118 47, 116 52 C114 55, 108 55, 98 55 L22 54 Z"
        stroke="var(--ink-color)"
        strokeWidth="1.05"
        strokeOpacity="0.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M42 26 C48 21, 57 20, 63 25"
        stroke="var(--ink-color)"
        strokeWidth="0.9"
        strokeOpacity="0.45"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Hand-drawn Camera Lens (Top-Right Hero)
 */
function SketchCameraLens({ className = "" }) {
  return (
    <svg
      viewBox="0 0 165 145"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Rear lens mount & cylinder */}
      <path
        d="M36 58 L64 40 C75 33, 94 35, 106 46 C118 57, 121 75, 114 88 L87 107"
        fill="var(--bg-primary)"
        stroke="var(--ink-color)"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Lens mount flange lines */}
      <path
        d="M52 48 C63 41, 82 44, 94 55 C106 66, 109 84, 101 97"
        stroke="var(--ink-color)"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      {/* Focus ring knurling lines */}
      <path
        d="M66 42 L73 37 M74 44 L81 39 M82 48 L89 43 M90 53 L97 48 M97 60 L104 55 M102 68 L109 63 M105 76 L112 71"
        stroke="var(--ink-color)"
        strokeWidth="0.85"
        strokeOpacity="0.6"
        strokeLinecap="round"
      />
      {/* Front barrel ellipse */}
      <ellipse
        cx="60"
        cy="82"
        rx="28"
        ry="34"
        transform="rotate(-18 60 82)"
        fill="var(--bg-primary)"
        stroke="var(--ink-color)"
        strokeWidth="1.35"
      />
      {/* Inner filter ring */}
      <ellipse
        cx="60"
        cy="82"
        rx="22"
        ry="27"
        transform="rotate(-18 60 82)"
        stroke="var(--ink-color)"
        strokeWidth="1"
      />
      {/* Glass & Aperture lines */}
      <ellipse
        cx="60"
        cy="82"
        rx="14"
        ry="17"
        transform="rotate(-18 60 82)"
        stroke="var(--ink-color)"
        strokeWidth="1.15"
      />
      {/* Aperture iris sketch inside glass */}
      <path
        d="M53 72 L67 74 M67 74 L70 86 M70 86 L58 92 M58 92 L50 84 M50 84 L53 72"
        stroke="var(--ink-color)"
        strokeWidth="0.85"
        strokeOpacity="0.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Highlight reflection arc */}
      <path
        d="M46 68 C48 63, 53 60, 58 60"
        stroke="var(--ink-color)"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Tiny lens badge / distance scale */}
      <path
        d="M114 66 L124 60"
        stroke="var(--ink-color)"
        strokeWidth="0.95"
        strokeLinecap="round"
      />
      <circle cx="127" cy="58" r="1.5" fill="var(--ink-color)" />
    </svg>
  );
}

/**
 * Small Flying Birds Sketch (Top-Right)
 */
function SketchBirds({ className = "" }) {
  return (
    <svg
      viewBox="0 0 130 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M10 34 C15 27, 22 27, 26 32 C30 27, 37 27, 42 33"
        stroke="var(--ink-color)"
        strokeWidth="1.05"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />
      <path
        d="M46 18 C50 13, 55 13, 58 17 C61 13, 66 13, 70 18"
        stroke="var(--ink-color)"
        strokeWidth="0.95"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
      <path
        d="M74 36 C78 31, 83 31, 86 35 C89 31, 94 31, 98 35"
        stroke="var(--ink-color)"
        strokeWidth="0.95"
        strokeOpacity="0.6"
        strokeLinecap="round"
      />
      <path
        d="M102 22 C105 18, 109 18, 112 21 C115 18, 119 18, 122 22"
        stroke="var(--ink-color)"
        strokeWidth="0.9"
        strokeOpacity="0.45"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Vintage Camera on a Tripod (Bottom-Left Hero)
 */
function SketchTripodCamera({ className = "" }) {
  return (
    <svg
      viewBox="0 0 160 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Vintage Rangefinder / Medium Format Body */}
      <rect
        x="48"
        y="24"
        width="64"
        height="40"
        rx="5"
        fill="var(--bg-primary)"
        stroke="var(--ink-color)"
        strokeWidth="1.35"
      />
      {/* Top chrome plate seam */}
      <path
        d="M49 36 L111 36"
        stroke="var(--ink-color)"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      {/* Viewfinder & rangefinder windows */}
      <rect
        x="56"
        y="28"
        width="12"
        height="6"
        rx="1.5"
        stroke="var(--ink-color)"
        strokeWidth="1"
      />
      <rect
        x="76"
        y="29"
        width="6"
        height="4"
        rx="1"
        stroke="var(--ink-color)"
        strokeWidth="0.9"
      />
      {/* Film advance crank & rewind knob */}
      <path
        d="M55 24 L55 19 L62 19 L62 24"
        stroke="var(--ink-color)"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M96 24 L96 19 L106 18"
        stroke="var(--ink-color)"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      {/* Center lens */}
      <circle
        cx="80"
        cy="49"
        r="13"
        fill="var(--bg-primary)"
        stroke="var(--ink-color)"
        strokeWidth="1.3"
      />
      <circle cx="80" cy="49" r="8" stroke="var(--ink-color)" strokeWidth="1" />
      <circle cx="80" cy="49" r="3.5" stroke="var(--ink-color)" strokeWidth="0.85" />
      {/* Shine mark */}
      <path
        d="M75 44 C76 42, 79 41, 82 42"
        stroke="var(--ink-color)"
        strokeWidth="0.85"
        strokeLinecap="round"
      />

      {/* Tripod Head & Pan Handle */}
      <rect
        x="71"
        y="64"
        width="18"
        height="9"
        rx="2"
        fill="var(--bg-primary)"
        stroke="var(--ink-color)"
        strokeWidth="1.2"
      />
      <path
        d="M89 68 L112 76"
        stroke="var(--ink-color)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="114" cy="77" r="2.2" stroke="var(--ink-color)" strokeWidth="1" />

      {/* Center Column & Collar */}
      <rect
        x="75"
        y="73"
        width="10"
        height="14"
        rx="2"
        fill="var(--bg-primary)"
        stroke="var(--ink-color)"
        strokeWidth="1.2"
      />
      <path
        d="M80 87 L80 124"
        stroke="var(--ink-color)"
        strokeWidth="1.1"
        strokeDasharray="3 2"
        strokeLinecap="round"
      />

      {/* Tripod Legs (3 slender double-line legs) */}
      {/* Left leg */}
      <path
        d="M75 84 L38 172"
        stroke="var(--ink-color)"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M77 86 L43 171"
        stroke="var(--ink-color)"
        strokeWidth="0.85"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />
      {/* Center leg */}
      <path
        d="M80 87 L80 176"
        stroke="var(--ink-color)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Right leg */}
      <path
        d="M85 84 L122 172"
        stroke="var(--ink-color)"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M83 86 L117 171"
        stroke="var(--ink-color)"
        strokeWidth="0.85"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />

      {/* Spreader struts */}
      <path
        d="M61 124 L80 130 L99 124"
        stroke="var(--ink-color)"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Leg locks */}
      <path
        d="M52 132 L58 134 M102 134 L108 132 M77 136 L83 136"
        stroke="var(--ink-color)"
        strokeWidth="1.3"
        strokeLinecap="round"
      />

      {/* Ground sketch pebbles & dots (matching MANABI footer ground texture) */}
      <circle cx="30" cy="176" r="1.5" fill="var(--ink-color)" fillOpacity="0.7" />
      <circle cx="46" cy="178" r="1.1" fill="var(--ink-color)" fillOpacity="0.5" />
      <circle cx="94" cy="179" r="1.4" fill="var(--ink-color)" fillOpacity="0.6" />
      <circle cx="131" cy="176" r="1.5" fill="var(--ink-color)" fillOpacity="0.7" />
      <path
        d="M24 174 C36 175, 48 174, 56 175 M106 175 C118 174, 128 175, 138 174"
        stroke="var(--ink-color)"
        strokeWidth="0.9"
        strokeOpacity="0.45"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Hand-drawn Photography Studio & Editing Workstation (Bottom-Right Hero)
 */
function SketchStudioWorkstation({ className = "" }) {
  return (
    <svg
      viewBox="0 0 210 165"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Studio Softbox Light Stand on Left */}
      <path
        d="M38 72 L38 144 M38 122 L24 146 M38 122 L51 146"
        stroke="var(--ink-color)"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Softbox head */}
      <path
        d="M16 42 L48 34 L54 68 L22 72 Z"
        fill="var(--bg-primary)"
        stroke="var(--ink-color)"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M48 34 L58 44 L54 68"
        stroke="var(--ink-color)"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {/* Light rays sketch */}
      <path
        d="M59 42 L68 38 M61 52 L71 52 M59 62 L67 66"
        stroke="var(--ink-color)"
        strokeWidth="0.9"
        strokeOpacity="0.5"
        strokeLinecap="round"
      />

      {/* Editing Desk */}
      <path
        d="M66 106 L186 106"
        stroke="var(--ink-color)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M76 106 L76 146 M176 106 L176 146"
        stroke="var(--ink-color)"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      {/* Desk shelf / drawer detail */}
      <path
        d="M76 114 L176 114"
        stroke="var(--ink-color)"
        strokeWidth="0.9"
        strokeOpacity="0.6"
        strokeLinecap="round"
      />

      {/* Editing Monitor */}
      <rect
        x="90"
        y="50"
        width="68"
        height="44"
        rx="3"
        fill="var(--bg-primary)"
        stroke="var(--ink-color)"
        strokeWidth="1.3"
      />
      {/* Monitor Stand */}
      <path
        d="M124 94 L124 106 M112 106 L136 106"
        stroke="var(--ink-color)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Timeline & Preview inside Monitor */}
      <rect
        x="96"
        y="56"
        width="36"
        height="22"
        rx="1.5"
        stroke="var(--ink-color)"
        strokeWidth="0.95"
      />
      {/* Tiny mountain preview inside monitor */}
      <path
        d="M98 75 L108 65 L116 72 L123 66 L130 75"
        stroke="var(--ink-color)"
        strokeWidth="0.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Color wheels / sliders panel */}
      <circle cx="144" cy="62" r="4.5" stroke="var(--ink-color)" strokeWidth="0.85" />
      <path
        d="M138 72 L152 72 M138 77 L149 77"
        stroke="var(--ink-color)"
        strokeWidth="0.85"
        strokeLinecap="round"
      />
      {/* Video editing timeline tracks */}
      <path
        d="M96 84 L152 84 M96 88 L138 88 M142 88 L152 88"
        stroke="var(--ink-color)"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      {/* Playhead */}
      <path
        d="M119 81 L119 91"
        stroke="var(--ink-color)"
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* Desk Lamp on Right */}
      <path
        d="M172 106 L172 102 L182 102 L182 106 M177 102 L183 78 L168 68"
        stroke="var(--ink-color)"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M161 72 L171 63 L175 72 Z"
        fill="var(--bg-primary)"
        stroke="var(--ink-color)"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />

      {/* Tiny Camera resting on desk */}
      <rect
        x="68"
        y="96"
        width="16"
        height="10"
        rx="2"
        fill="var(--bg-primary)"
        stroke="var(--ink-color)"
        strokeWidth="1.05"
      />
      <circle cx="76" cy="101" r="2.8" stroke="var(--ink-color)" strokeWidth="0.9" />

      {/* Ground sketch dots & tuft */}
      <circle cx="20" cy="150" r="1.4" fill="var(--ink-color)" fillOpacity="0.65" />
      <circle cx="62" cy="151" r="1.2" fill="var(--ink-color)" fillOpacity="0.5" />
      <circle cx="144" cy="152" r="1.5" fill="var(--ink-color)" fillOpacity="0.65" />
      <circle cx="192" cy="149" r="1.2" fill="var(--ink-color)" fillOpacity="0.55" />
      <path
        d="M15 147 C42 148, 70 147, 94 148 M124 148 C150 147, 174 148, 198 147"
        stroke="var(--ink-color)"
        strokeWidth="0.9"
        strokeOpacity="0.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Slowly Rotating Camera Aperture Sketch (Decorative)
 */
function SketchAperture({ className = "" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle
        cx="32"
        cy="32"
        r="24"
        stroke="var(--ink-color)"
        strokeWidth="1.1"
        strokeOpacity="0.7"
      />
      <circle
        cx="32"
        cy="32"
        r="20"
        stroke="var(--ink-color)"
        strokeWidth="0.8"
        strokeOpacity="0.4"
        strokeDasharray="2 3"
      />
      {/* 6 Aperture Blades */}
      <path
        d="M32 12 L41 28 M49 22 L39 36 M49 42 L31 40 M32 52 L23 36 M15 42 L25 28 M15 22 L33 24"
        stroke="var(--ink-color)"
        strokeWidth="1"
        strokeOpacity="0.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Floating Photo Frame Sketch (Decorative)
 */
function SketchPhotoFrame({ className = "" }) {
  return (
    <svg
      viewBox="0 0 72 82"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect
        x="8"
        y="10"
        width="56"
        height="64"
        rx="2"
        transform="rotate(-5 36 42)"
        fill="var(--bg-primary)"
        stroke="var(--ink-color)"
        strokeWidth="1.1"
        strokeOpacity="0.75"
      />
      <rect
        x="14"
        y="16"
        width="44"
        height="40"
        rx="1"
        transform="rotate(-5 36 42)"
        stroke="var(--ink-color)"
        strokeWidth="0.9"
        strokeOpacity="0.6"
      />
      {/* Sketch mountain & sun inside */}
      <path
        d="M17 50 L28 38 L37 46 L44 39 L55 49"
        stroke="var(--ink-color)"
        strokeWidth="0.85"
        strokeOpacity="0.55"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="46"
        cy="27"
        r="3.2"
        stroke="var(--ink-color)"
        strokeWidth="0.85"
        strokeOpacity="0.55"
      />
    </svg>
  );
}

/**
 * Film Strip Sketch (Decorative)
 */
function SketchFilmStrip({ className = "" }) {
  return (
    <svg
      viewBox="0 0 92 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M6 16 C28 10, 56 12, 84 8 L86 38 C58 42, 30 40, 8 44 Z"
        fill="var(--bg-primary)"
        stroke="var(--ink-color)"
        strokeWidth="1.05"
        strokeOpacity="0.7"
        strokeLinejoin="round"
      />
      {/* Frames */}
      <path
        d="M27 14 L29 41 M50 12 L52 40 M71 10 L73 39"
        stroke="var(--ink-color)"
        strokeWidth="0.85"
        strokeOpacity="0.5"
      />
      {/* Sprocket holes top */}
      <path
        d="M14 18 L17 18 M35 16 L38 16 M58 14 L61 14 M77 12 L80 12"
        stroke="var(--ink-color)"
        strokeWidth="1.4"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
      {/* Sprocket holes bottom */}
      <path
        d="M16 39 L19 39 M37 37 L40 37 M59 36 L62 36 M78 34 L81 34"
        stroke="var(--ink-color)"
        strokeWidth="1.4"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Tiny 4-point sparkle star
 */
function SketchStar({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M12 3 C12.4 8.5, 15.5 11.6, 21 12 C15.5 12.4, 12.4 15.5, 12 21 C11.6 15.5, 8.5 12.4, 3 12 C8.5 11.6, 11.6 8.5, 12 3 Z"
        stroke="var(--ink-color)"
        strokeWidth="1.1"
        strokeOpacity="0.65"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Orchestrates all hand-drawn hero illustrations with subtle floating motion
 * and GPU-accelerated mouse parallax.
 */
export default function HeroIllustrations({ smoothX, smoothY }) {
  // Subtle depth layers for parallax
  const farX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const farY = useTransform(smoothY, [-1, 1], [-8, 8]);

  const midX = useTransform(smoothX, [-1, 1], [-16, 16]);
  const midY = useTransform(smoothY, [-1, 1], [-12, 12]);

  const nearX = useTransform(smoothX, [-1, 1], [14, -14]);
  const nearY = useTransform(smoothY, [-1, 1], [10, -10]);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* TOP LEFT: Sketch cloud + Hand-drawn DSLR camera */}
      <motion.div
        style={{ x: farX, y: farY }}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15 }}
        className="absolute top-[74px] left-[4%] sm:top-[80px] sm:left-[4%] lg:left-[7%]"
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="relative"
        >
          <SketchCloud className="w-[66px] sm:w-[92px] lg:w-[122px] -mb-2.5 ml-7 opacity-75" />
          <SketchDSLR className="w-[74px] sm:w-[104px] lg:w-[144px] -rotate-6" />
        </motion.div>
      </motion.div>

      {/* TOP RIGHT: Flying birds + Hand-drawn Camera Lens */}
      <motion.div
        style={{ x: midX, y: midY }}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="absolute top-[72px] right-[4%] sm:top-[78px] sm:right-[4%] lg:right-[7%]"
      >
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
          className="flex flex-col items-end"
        >
          <SketchBirds className="w-[72px] sm:w-[100px] lg:w-[130px] mr-4 mb-0.5 opacity-80" />
          <SketchCameraLens className="w-[70px] sm:w-[98px] lg:w-[134px] rotate-3" />
        </motion.div>
      </motion.div>

      {/* DECORATIVE FLOATING PHOTO FRAME (Outer-Left Margin, Large Screens) */}
      <motion.div
        style={{ x: nearX, y: nearY }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="hidden lg:block absolute top-[265px] left-[5%] xl:left-[10%]"
      >
        <motion.div
          animate={{ y: [0, 5, 0], rotate: [-4, -1, -4] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <SketchPhotoFrame className="w-[52px] xl:w-[60px]" />
        </motion.div>
      </motion.div>

      {/* DECORATIVE ROTATING APERTURE + FILM STRIP (Outer-Right Margin, Large Screens) */}
      <motion.div
        style={{ x: farX, y: farY }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.85 }}
        transition={{ duration: 1, delay: 0.45 }}
        className="hidden lg:flex flex-col items-center gap-6 absolute top-[255px] right-[5%] xl:right-[10%]"
      >
        <div className="animate-aperture-spin">
          <SketchAperture className="w-[46px] xl:w-[54px]" />
        </div>
        <motion.div
          animate={{ y: [0, -4, 0], rotate: [4, 7, 4] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <SketchFilmStrip className="w-[66px] xl:w-[76px] opacity-80" />
        </motion.div>
      </motion.div>

      {/* SMALL STARS & INK DOTS (Sparse, airy) */}
      <motion.div
        animate={{ opacity: [0.35, 0.75, 0.35], scale: [0.95, 1.05, 0.95] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="hidden md:block absolute top-[148px] left-[23%]"
      >
        <SketchStar className="w-4 h-4" />
      </motion.div>
      <motion.div
        animate={{ opacity: [0.3, 0.7, 0.3], scale: [1, 1.08, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="hidden md:block absolute top-[142px] right-[22%]"
      >
        <SketchStar className="w-3.5 h-3.5" />
      </motion.div>

      {/* BOTTOM LEFT: Vintage Camera on Tripod */}
      <motion.div
        style={{ x: midX, y: farY }}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3 }}
        className="hidden sm:block absolute bottom-[22px] left-[3%] md:bottom-[28px] md:left-[6%] lg:left-[10%]"
      >
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        >
          <SketchTripodCamera className="w-[98px] md:w-[122px] lg:w-[144px]" />
        </motion.div>
      </motion.div>

      {/* BOTTOM RIGHT: Hand-drawn Photography Studio & Editing Workstation */}
      <motion.div
        style={{ x: nearX, y: farY }}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.35 }}
        className="hidden sm:block absolute bottom-[22px] right-[3%] md:bottom-[28px] md:right-[5%] lg:right-[9%]"
      >
        <motion.div
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
        >
          <SketchStudioWorkstation className="w-[132px] md:w-[162px] lg:w-[192px]" />
        </motion.div>
      </motion.div>
    </div>
  );
}
