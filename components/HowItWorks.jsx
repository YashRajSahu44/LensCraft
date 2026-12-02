"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Discover",
    description: "Explore talented creative professionals.",
    detail:
      "Browse handpicked portfolios, visual reels and distinct editing styles without algorithmic noise.",
  },
  {
    number: "02",
    title: "Connect",
    description: "Hire creators or publish your own project.",
    detail:
      "Share your moodboard, timeline and creative brief—or invite your favorite photographer directly.",
  },
  {
    number: "03",
    title: "Create",
    description: "Collaborate, share files and receive your final work.",
    detail:
      "Review proofs, exchange frame-accurate notes and download high-resolution deliverables effortlessly.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative mx-auto max-w-[1040px] border-t border-[var(--border-color)] px-6 py-24 sm:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-[580px] text-center"
      >
        <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-[var(--text-muted)]">
          The Process
        </p>
        <h2 className="mt-4 text-[32px] font-bold tracking-[-0.03em] leading-[1.15] text-[var(--text-primary)] sm:text-[42px]">
          From Idea to{" "}
          <span className="font-serif-editorial font-normal italic">
            Creation
          </span>
        </h2>
      </motion.div>

      <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
        {steps.map((step, index) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.65,
              delay: index * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative flex flex-col border-l border-[var(--border-color)] pl-6 md:border-l-0 md:border-t md:pt-8 md:pl-0"
          >
            <div className="flex items-baseline gap-3">
              <span className="font-serif-editorial text-[28px] italic text-[var(--text-primary)]">
                {step.number}.
              </span>
              <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                {step.title}
              </h3>
            </div>
            <p className="mt-3 text-[15px] font-medium leading-[1.6] text-[var(--text-primary)]">
              {step.description}
            </p>
            <p className="mt-2 text-[14px] leading-[1.65] text-[var(--text-secondary)]">
              {step.detail}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
