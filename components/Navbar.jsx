"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Aperture, Moon, Sun, Menu, X } from "lucide-react";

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
        className="flex w-full max-w-[860px] items-center justify-between rounded-full border border-[var(--border-color)] bg-[var(--bg-elevated)] px-4 py-2 shadow-[0_2px_18px_rgba(0,0,0,0.04)] backdrop-blur-md sm:px-5"
      >
        {/* Left: Logo + Minimal Aperture Icon */}
        <a
          href="#home"
          className="flex items-center gap-2 text-[15px] font-bold tracking-tight text-[var(--text-primary)] transition-opacity hover:opacity-80"
        >
          <Aperture className="h-[18px] w-[18px] stroke-[1.9] text-[var(--primary)]" />
          <span>LensCraft</span>
        </a>

        {/* Center Navigation Links */}
        <ul className="hidden items-center gap-6 md:flex">
          {navLinks.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="text-[13.5px] font-normal text-[var(--text-secondary)] transition-colors hover:text-[var(--primary)]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Actions + Optional Theme Toggle */}
        <div className="flex items-center gap-2">
          <a
            href="#cta"
            className="hidden rounded-full px-3 py-1.5 text-[13px] font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] sm:inline-flex"
          >
            Login
          </a>

          <motion.a
            href="#community"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center rounded-full bg-[var(--btn-bg)] px-4 py-1.5 text-[12.5px] font-medium text-[var(--btn-text)] transition-colors hover:bg-[var(--btn-hover)] sm:text-[13px]"
          >
            Join as Creator
          </motion.a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-secondary)] transition-colors hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]"
          >
            {dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-primary)] md:hidden"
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
            className="mt-2 w-full max-w-[860px] rounded-2xl border border-[var(--border-color)] bg-[var(--bg-elevated)] p-4 shadow-[0_8px_24px_rgba(0,0,0,0.06)] backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col gap-3">
              {navLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-2 py-1.5 text-[14px] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="border-t border-[var(--border-color)] pt-2">
                <a
                  href="#cta"
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-2 py-1.5 text-[14px] font-medium text-[var(--text-primary)]"
                >
                  Login
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
