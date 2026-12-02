"use client";

import { motion } from "framer-motion";
import { Search, MessageSquarePlus, CheckCircle2 } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Discover",
    description: "Explore talented creative professionals.",
    detail:
      "Browse handpicked portfolios, visual reels and distinct editing styles without algorithmic noise.",
    badge: "Curated Talent",
    icon: Search,
    tilt: "-rotate-1",
  },
  {
    number: "02",
    title: "Connect",
    description: "Hire creators or publish your own project.",
    detail:
      "Share your moodboard, timeline and creative brief—or invite your favorite photographer directly.",
    badge: "Direct Briefs",
    icon: MessageSquarePlus,
    tilt: "rotate-1",
  },
  {
    number: "03",
    title: "Create",
    description: "Collaborate, share files and receive your final work.",
    detail:
      "Review proofs, exchange frame-accurate notes and download high-resolution deliverables effortlessly.",
    badge: "Final Delivery",
    icon: CheckCircle2,
    tilt: "-rotate-1",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative mx-auto max-w-[1080px] border-t border-[var(--border-color)] px-6 py-24 sm:py-32"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-[600px] text-center"
      >
        <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
          The Process
        </p>
        <h2 className="mt-3 text-[34px] font-bold tracking-[-0.03em] leading-[1.12] text-[var(--text-primary)] sm:text-[46px]">
          From Idea to{" "}
          <span className="font-serif-editorial font-normal italic text-[var(--primary)]">
            Creation
          </span>
        </h2>
        <p className="mt-4 text-[15px] leading-[1.7] text-[var(--text-secondary)]">
          Three focused steps to take your visual project from a rough concept
          to finished frames.
        </p>
      </motion.div>

      {/* Tactile 3-Step Cards with Sketch Connector */}
      <div className="relative mt-16 grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-6">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -5, rotate: 0 }}
              className={`group relative flex flex-col justify-between rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-7 shadow-[4px_4px_0px_var(--ink-color)] transition-shadow duration-200 hover:shadow-[6px_6px_0px_var(--ink-color)] ${step.tilt}`}
            >
              <div>
                {/* Top Row: Step Number Pill + Mini Icon */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--primary)] px-3 py-1 text-[12px] font-bold text-white">
                    <span className="font-serif-editorial italic text-[13px]">
                      {step.number}
                    </span>
                    <span>•</span>
                    <span>{step.badge}</span>
                  </span>

                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors group-hover:border-[var(--primary)] group-hover:bg-[var(--primary-soft)] group-hover:text-[var(--primary)]">
                    <Icon className="h-4 w-4 stroke-[1.8]" />
                  </div>
                </div>

                {/* Step Title & Copy */}
                <h3 className="mt-7 text-[22px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[15px] font-medium leading-[1.55] text-[var(--text-primary)]">
                  {step.description}
                </p>
                <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
                  {step.detail}
                </p>
              </div>

              {/* Subtle Bottom Step Progress Bar */}
              <div className="mt-7 flex items-center gap-2 pt-2">
                {[0, 1, 2].map((dot) => (
                  <span
                    key={dot}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      dot <= index
                        ? "w-7 bg-[var(--primary)]"
                        : "w-2 bg-[var(--border-color)]"
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
