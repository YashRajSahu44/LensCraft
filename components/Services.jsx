"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Camera,
  Scissors,
  Clapperboard,
  SlidersHorizontal,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    id: "photography",
    num: "01",
    title: "Photography",
    tagline: "Editorial, portrait, product & documentary",
    description:
      "Commission photographers with a signature aesthetic—from natural-light lookbooks to studio product campaigns.",
    specs: ["50MP RAW", "Natural & Studio", "48h Proofs"],
    icon: Camera,
  },
  {
    id: "video-editing",
    num: "02",
    title: "Video Editing",
    tagline: "Narrative pacing, sound design & reels",
    description:
      "Turn raw footage into rhythmic stories with frame-accurate cuts, crisp audio mixing and seamless transitions.",
    specs: ["4K 60fps", "Sound Design", "Multi-Cam"],
    icon: Scissors,
  },
  {
    id: "cinematography",
    num: "03",
    title: "Cinematography",
    tagline: "Atmospheric lighting, framing & motion",
    description:
      "Partner with directors of photography who craft mood, lens character and movement for films and brand stories.",
    specs: ["2.39:1 Scope", "Cinema Lenses", "Color Pipeline"],
    icon: Clapperboard,
  },
  {
    id: "photo-retouching",
    num: "04",
    title: "Photo Retouching",
    tagline: "Tonal grading & natural skin fidelity",
    description:
      "Preserve authentic texture while refining color balance, lighting continuity and print-ready detail.",
    specs: ["16-Bit TIFF", "Color Match", "Print Ready"],
    icon: SlidersHorizontal,
  },
  {
    id: "motion-graphics",
    num: "05",
    title: "Motion Graphics",
    tagline: "Title sequences, kinetic type & VFX",
    description:
      "Elevate films and campaigns with minimal title cards, custom kinetic typography and clean compositing.",
    specs: ["60fps Vector", "Title Cards", "Alpha Export"],
    icon: Sparkles,
  },
];

function DisciplinePreview({ service }) {
  if (service.id === "photography") {
    return (
      <div className="relative flex h-[210px] items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-5">
        {/* Viewfinder corner brackets */}
        <div className="pointer-events-none absolute inset-4 border border-dashed border-[var(--border-color)]" />
        <div className="relative flex w-full max-w-[240px] flex-col items-center">
          <div className="flex w-full items-center justify-between text-[10px] font-mono text-[var(--text-muted)]">
            <span>ISO 200</span>
            <span className="inline-flex items-center gap-1 text-[var(--primary)] font-semibold">
              ● AF-C
            </span>
            <span>1/500s</span>
          </div>
          {/* Lime focus reticle */}
          <div className="my-5 flex h-20 w-28 items-center justify-center rounded-lg border-[1.5px] border-[var(--primary)] bg-[var(--primary-soft)]">
            <div className="h-3 w-3 rounded-full border-[1.5px] border-[var(--primary)]" />
          </div>
          <div className="flex w-full items-center justify-between text-[10px] font-mono text-[var(--text-muted)]">
            <span>f/1.4</span>
            <span>85mm Prime</span>
            <span>RAW</span>
          </div>
        </div>
      </div>
    );
  }

  if (service.id === "video-editing") {
    return (
      <div className="relative flex h-[210px] flex-col justify-between rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-5">
        <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
          <span>00:01:14:08</span>
          <span className="rounded-full bg-[var(--primary-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--primary)]">
            Timeline Active
          </span>
        </div>
        {/* Multi-track timeline */}
        <div className="relative space-y-2.5 py-2">
          {/* Playhead */}
          <div className="absolute top-0 bottom-0 left-[56%] z-10 w-[2px] bg-[var(--primary)]">
            <div className=" -ml-[4px] h-2.5 w-2.5 rotate-45 bg-[var(--primary)]" />
          </div>
          <div className="flex gap-1.5">
            <div className="h-6 w-[38%] rounded-md border border-[var(--ink-color)] bg-[var(--bg-card)]" />
            <div className="h-6 w-[44%] rounded-md border border-[var(--primary)] bg-[var(--primary-soft)]" />
            <div className="h-6 w-[18%] rounded-md border border-[var(--ink-color)] bg-[var(--bg-card)]" />
          </div>
          <div className="flex gap-1.5">
            <div className="h-5 w-[24%] rounded-md border border-[var(--border-color)] bg-[var(--bg-card)]" />
            <div className="h-5 w-[60%] rounded-md border border-[var(--border-color)] bg-[var(--bg-card)]" />
          </div>
          {/* Audio waveform */}
          <div className="flex h-6 items-end gap-1 pt-1">
            {[40, 75, 55, 90, 65, 80, 45, 70, 95, 60, 50, 85, 65, 45, 70, 55].map(
              (h, idx) => (
                <div
                  key={idx}
                  style={{ height: `${h}%` }}
                  className={`flex-1 rounded-full ${
                    idx > 4 && idx < 11
                      ? "bg-[var(--primary)]"
                      : "bg-[var(--border-color)]"
                  }`}
                />
              )
            )}
          </div>
        </div>
        <div className="flex justify-between text-[10px] font-mono text-[var(--text-muted)]">
          <span>V1 • A-Roll</span>
          <span>A1 • Master Mix</span>
        </div>
      </div>
    );
  }

  if (service.id === "cinematography") {
    return (
      <div className="relative flex h-[210px] flex-col justify-between rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-5">
        <div className="flex items-center justify-between text-[10px] font-mono text-[var(--text-muted)]">
          <span>2.39:1 ANAMORPHIC</span>
          <span className="text-[var(--primary)] font-semibold">24 FPS</span>
        </div>
        {/* Letterbox frame */}
        <div className="my-2 overflow-hidden rounded-lg border-[1.5px] border-[var(--ink-color)] bg-[#171717]">
          <div className="h-3 bg-[#111111]" />
          <div className="flex h-20 items-center justify-center bg-gradient-to-b from-[#232323] to-[#171717]">
            <svg viewBox="0 0 180 50" fill="none" className="h-12 w-40">
              <path
                d="M10 42 L48 16 L76 32 L114 12 L170 42"
                stroke="#63c330"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="136" cy="14" r="5" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.3" />
            </svg>
          </div>
          <div className="h-3 bg-[#111111]" />
        </div>
        <div className="flex justify-between text-[10px] font-mono text-[var(--text-muted)]">
          <span>35mm T1.5</span>
          <span>Key : Fill 4:1</span>
        </div>
      </div>
    );
  }

  if (service.id === "photo-retouching") {
    return (
      <div className="relative flex h-[210px] flex-col justify-between rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-5">
        <div className="flex items-center justify-between text-[11px] font-medium text-[var(--text-secondary)]">
          <span>Tone Curve</span>
          <span className="font-mono text-[10px] text-[var(--primary)]">
            +12 Contrast
          </span>
        </div>
        <svg viewBox="0 0 220 96" fill="none" className="my-1 h-28 w-full">
          <path
            d="M10 86 L210 10"
            stroke="var(--border-color)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <path
            d="M10 86 C65 80, 95 48, 130 34 C165 20, 185 16, 210 10 L210 86 Z"
            fill="var(--primary)"
            fillOpacity="0.16"
          />
          <path
            d="M10 86 C65 80, 95 48, 130 34 C165 20, 185 16, 210 10"
            stroke="var(--primary)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="84" cy="59" r="4" fill="var(--bg-card)" stroke="var(--ink-color)" strokeWidth="1.8" />
          <circle cx="146" cy="28" r="4" fill="var(--primary)" stroke="var(--ink-color)" strokeWidth="1.8" />
        </svg>
        <div className="flex justify-between text-[10px] font-mono text-[var(--text-muted)]">
          <span>Shadows</span>
          <span>Midtones</span>
          <span>Highlights</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-[210px] flex-col justify-between rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-5">
      <div className="flex items-center justify-between text-[10px] font-mono text-[var(--text-muted)]">
        <span>BEZIER EASING</span>
        <span className="text-[var(--primary)] font-semibold">0.65s</span>
      </div>
      <div className="flex flex-1 items-center justify-center">
        <svg viewBox="0 0 200 80" fill="none" className="h-24 w-full">
          <path
            d="M20 64 C70 64, 130 16, 180 16"
            stroke="var(--ink-color)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line x1="20" y1="64" x2="72" y2="64" stroke="var(--primary)" strokeWidth="1.5" />
          <line x1="180" y1="16" x2="128" y2="16" stroke="var(--primary)" strokeWidth="1.5" />
          <circle cx="72" cy="64" r="3.5" fill="var(--primary)" />
          <circle cx="128" cy="16" r="3.5" fill="var(--primary)" />
          <rect x="15" y="59" width="10" height="10" transform="rotate(45 20 64)" fill="var(--bg-card)" stroke="var(--ink-color)" strokeWidth="1.8" />
          <rect x="175" y="11" width="10" height="10" transform="rotate(45 180 16)" fill="var(--primary)" stroke="var(--ink-color)" strokeWidth="1.8" />
        </svg>
      </div>
      <div className="flex justify-between text-[10px] font-mono text-[var(--text-muted)]">
        <span>Scale • Opacity</span>
        <span>60 fps Vector</span>
      </div>
    </div>
  );
}

export default function Services() {
  const [activeId, setActiveId] = useState(services[0].id);
  const activeService =
    services.find((item) => item.id === activeId) || services[0];
  const ActiveIcon = activeService.icon;

  return (
    <section
      id="services"
      className="relative mx-auto max-w-[1080px] px-6 py-24 sm:py-32"
    >
      {/* Editorial Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
      >
        <div className="max-w-[540px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
            Creative Disciplines
          </p>
          <h2 className="mt-3 text-[34px] font-bold tracking-[-0.03em] leading-[1.12] text-[var(--text-primary)] sm:text-[46px]">
            Everything You Need to{" "}
            <span className="font-serif-editorial font-normal italic text-[var(--primary)]">
              Create
            </span>
          </h2>
        </div>
        <p className="max-w-[380px] text-[15px] leading-[1.7] text-[var(--text-secondary)]">
          Curated visual specialists across every stage of production—from the
          first shutter click to the final grade.
        </p>
      </motion.div>

      {/* Interactive 2-Column Editorial Showcase */}
      <div className="mt-14 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Numbered Interactive Discipline List */}
        <div className="divide-y divide-[var(--border-color)] border-y border-[var(--border-color)] lg:col-span-7">
          {services.map((service) => {
            const Icon = service.icon;
            const isActive = service.id === activeId;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveId(service.id)}
                onMouseEnter={() => setActiveId(service.id)}
                className="group flex w-full items-center justify-between gap-4 py-5 text-left transition-colors"
              >
                <div className="flex items-center gap-4 sm:gap-5">
                  <span
                    className={`font-serif-editorial text-[20px] italic transition-colors ${
                      isActive
                        ? "text-[var(--primary)]"
                        : "text-[var(--text-muted)] group-hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {service.num}
                  </span>

                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 ${
                      isActive
                        ? "border-[var(--ink-color)] bg-[var(--primary)] text-white shadow-[2px_2px_0px_var(--ink-color)]"
                        : "border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-primary)] group-hover:border-[var(--ink-color)]"
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px] stroke-[1.6]" />
                  </div>

                  <div>
                    <h3
                      className={`text-[18px] font-semibold tracking-[-0.02em] transition-colors sm:text-[20px] ${
                        isActive
                          ? "text-[var(--text-primary)]"
                          : "text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {service.title}
                    </h3>
                    <p className="mt-0.5 text-[13px] text-[var(--text-muted)]">
                      {service.tagline}
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                    isActive
                      ? "translate-x-0.5 -translate-y-0.5 text-[var(--primary)]"
                      : "text-[var(--text-muted)] opacity-0 group-hover:opacity-100"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Right: Tactile Neo-Editorial Preview Card */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-6 shadow-[5px_5px_0px_var(--ink-color)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="inline-flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--primary-soft)] text-[var(--primary)]">
                      <ActiveIcon className="h-4 w-4 stroke-[1.8]" />
                    </span>
                    <span className="text-[14px] font-semibold text-[var(--text-primary)]">
                      {activeService.title}
                    </span>
                  </div>
                  <span className="font-serif-editorial text-[16px] italic text-[var(--text-muted)]">
                    {activeService.num} / 05
                  </span>
                </div>

                <DisciplinePreview service={activeService} />

                <p className="mt-5 text-[14px] leading-[1.65] text-[var(--text-secondary)]">
                  {activeService.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {activeService.specs.map((spec) => (
                    <span
                      key={spec}
                      className="rounded-full border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 py-1 text-[11px] font-medium text-[var(--text-secondary)]"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
