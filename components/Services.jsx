"use client";

import { motion } from "framer-motion";
import {
  Camera,
  Scissors,
  Clapperboard,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";

const services = [
  {
    title: "Photography",
    description:
      "Editorial, portrait, product and documentary shoots crafted with a distinct eye.",
    icon: Camera,
  },
  {
    title: "Video Editing",
    description:
      "Narrative pacing, sound design and seamless cuts for films, reels and campaigns.",
    icon: Scissors,
  },
  {
    title: "Cinematography",
    description:
      "Atmospheric lighting, framing and motion that elevate every story on screen.",
    icon: Clapperboard,
  },
  {
    title: "Photo Retouching",
    description:
      "Tonal grading, skin fidelity and delicate cleanup that preserves natural texture.",
    icon: SlidersHorizontal,
  },
  {
    title: "Motion Graphics",
    description:
      "Minimal title sequences, kinetic typography and clean visual effects.",
    icon: Sparkles,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative mx-auto max-w-[1080px] px-6 py-24 sm:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-[600px] text-center"
      >
        <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
          Creative Disciplines
        </p>
        <h2 className="mt-4 text-[32px] font-bold tracking-[-0.03em] leading-[1.15] text-[var(--text-primary)] sm:text-[42px]">
          Everything You Need to{" "}
          <span className="font-serif-editorial font-normal italic text-[var(--primary)]">
            Create
          </span>
        </h2>
        <p className="mt-4 text-[15px] leading-[1.7] text-[var(--text-secondary)]">
          Curated visual specialists across every stage of production—from the
          first shutter click to the final grade.
        </p>
      </motion.div>

      <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: index * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -3 }}
              className="group flex flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-6 transition-colors duration-200 hover:border-[var(--primary)]"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-primary)] transition-colors duration-200 group-hover:border-[var(--primary)] group-hover:bg-[var(--primary-soft)] group-hover:text-[var(--primary)]">
                  <Icon className="h-[18px] w-[18px] stroke-[1.35]" />
                </div>
                <h3 className="mt-6 text-[16px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
                  {service.description}
                </p>
              </div>
              <div className="mt-6 h-[1.5px] w-6 bg-[var(--border-color)] transition-all duration-300 group-hover:w-12 group-hover:bg-[var(--primary)]" />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
