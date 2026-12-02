"use client";

import { Aperture } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-color)] bg-[var(--bg-primary)]">
      <div className="mx-auto flex max-w-[1080px] flex-col items-center justify-between gap-6 px-6 py-10 sm:flex-row">
        <a
          href="#home"
          className="flex items-center gap-2 text-[14px] font-semibold tracking-tight text-[var(--text-primary)]"
        >
          <Aperture className="h-4 w-4 stroke-[1.9] text-[var(--primary)]" />
          <span>LensCraft</span>
        </a>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-6 text-[13px] text-[var(--text-secondary)]">
          <a href="#home" className="transition-colors hover:text-[var(--primary)]">
            Home
          </a>
          <a href="#services" className="transition-colors hover:text-[var(--primary)]">
            Services
          </a>
          <a href="#how-it-works" className="transition-colors hover:text-[var(--primary)]">
            How It Works
          </a>
          <a href="#community" className="transition-colors hover:text-[var(--primary)]">
            Community
          </a>
        </nav>

        <p className="text-[12.5px] text-[var(--text-muted)]">
          © {new Date().getFullYear()} LensCraft. Crafted for visual storytellers.
        </p>
      </div>
    </footer>
  );
}
