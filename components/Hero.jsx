"use client";

import { useMotionValue, useSpring, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import HeroIllustrations from "./HeroIllustrations";
import WavyLandscape from "./WavyLandscape";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 45, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 45, damping: 20 });

  const handleMouseMove = (event) => {
    const { currentTarget, clientX, clientY } = event;
    const rect = currentTarget.getBoundingClientRect();
    const normalizedX = ((clientX - rect.left) / rect.width) * 2 - 1;
    const normalizedY = ((clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(normalizedX);
    mouseY.set(normalizedY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[760px] flex-col justify-between overflow-hidden pt-44 pb-8 sm:min-h-[820px] sm:pt-48 md:min-h-screen md:pt-48"
    >
      {/* Hand-drawn floating photography illustrations with mouse parallax */}
      <HeroIllustrations smoothX={smoothX} smoothY={smoothY} />

      {/* Central Editorial Headline & Supporting Copy */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto flex max-w-[780px] flex-col items-center px-6 text-center"
      >
        <motion.h1 variants={itemVariants} className="flex flex-col items-center">
          <span className="text-[38px] font-bold tracking-[-0.035em] leading-[1.04] text-[var(--text-primary)] sm:text-[54px] md:text-[64px] lg:text-[74px]">
            Your Vision
          </span>
          <span className="font-serif-editorial mt-1 text-[35px] font-normal italic tracking-[-0.015em] leading-[1.08] text-[var(--text-primary)] sm:text-[52px] md:text-[62px] lg:text-[74px]">
            Starts With{" "}
            <span className="text-[var(--primary)]">LensCraft</span>
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mt-7 max-w-[545px] text-[15px] leading-[1.7] text-[var(--text-secondary)] sm:mt-8 sm:text-[16px]"
        >
          Discover talented photographers, video editors and creative
          professionals. Find the right talent, bring your ideas to life and
          create something worth remembering.
        </motion.p>
      </motion.div>

      {/* Wavy Landscape Horizon + Centered CTA */}
      <div className="relative z-10 mt-6 flex flex-col items-center sm:mt-8">
        <WavyLandscape />

        {/* CTA sitting centered beneath the gentle horizon valley */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 -mt-10 flex flex-col items-center px-6 pb-8 text-center sm:-mt-12 sm:pb-14 md:pb-16"
        >
          <motion.a
            href="#services"
            whileHover={{ y: -2, scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
            className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--btn-bg)] px-7 py-3.5 text-[14px] font-medium text-[var(--btn-text)] shadow-[0_8px_24px_var(--primary-shadow)] transition-colors hover:bg-[var(--btn-hover)]"
          >
            <span>Explore Creators</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </motion.a>

          <p className="mt-4 text-[13.5px] text-[var(--text-secondary)]">
            Looking to hire?{" "}
            <a
              href="/login"
              className="font-medium text-[var(--text-primary)] underline decoration-[var(--primary)] underline-offset-4 transition-colors hover:text-[var(--primary)]"
            >
              Post a Project
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
