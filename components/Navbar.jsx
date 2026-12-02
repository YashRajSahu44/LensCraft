"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Aperture, Moon, Sun, Menu, X, ArrowRight } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Explore", href: "#services" },
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
];

export default function Navbar() {
  const [dark, setDark] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setDark(isDark);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 flex flex-col items-center px-4">
      <motion.nav
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Primary navigation"
        className="flex w-full max-w-[880px] items-center justify-between rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] px-3 py-2 shadow-[3px_3px_0px_var(--ink-color)] sm:px-4"
      >
        {/* Left: Brand Badge + Wordmark */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 pl-1 text-[15px] font-bold tracking-tight text-[var(--text-primary)]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--primary)] text-white transition-transform duration-200 group-hover:rotate-45">
            <Aperture className="h-4 w-4 stroke-[2]" />
          </span>
          <span>LensCraft</span>
        </a>

        {/* Center Navigation Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="rounded-full px-3.5 py-1.5 text-[13.5px] font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--primary-soft)] hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Single Get Started CTA + Theme Toggle */}
        <div className="flex items-center gap-2">
          <motion.a
            href="/login"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--btn-bg)] px-4 py-1.5 text-[12.5px] font-semibold text-[var(--btn-text)] shadow-[2px_2px_0px_var(--ink-color)] transition-colors hover:bg-[var(--btn-hover)] sm:text-[13px]"
          >
            <span>Get Started</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </motion.a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            className="flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors hover:bg-[var(--primary-soft)]"
          >
            {dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] text-[var(--text-primary)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mt-2.5 w-full max-w-[880px] rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-4 shadow-[4px_4px_0px_var(--ink-color)] md:hidden"
          >
            <ul className="flex flex-col gap-2">
              {navLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-3 py-2 text-[14px] font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--primary-soft)] hover:text-[var(--text-primary)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="border-t border-[var(--border-color)] pt-2">
                <a
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-3 py-2 text-[14px] font-semibold text-[var(--primary)]"
                >
                  Get Started →
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
