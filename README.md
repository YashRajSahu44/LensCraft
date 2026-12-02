# LensCraft

**LensCraft** is a photography and video editing services marketplace built with **Next.js (App Router)**, **JavaScript (JSX)**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**. It features a neo-editorial visual identity pairing crisp ink borders, offset card shadows, warm off-white surfaces, a lime green (`#63c330`) primary accent, and playful hand-drawn SVG doodles.

---

## Tech Stack

- **Framework**: Next.js 15 (App Router, JavaScript only — no TypeScript)
- **UI & Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`), CSS custom properties with light/dark theme support
- **Typography**: `Inter` (headings & body) and `Playfair Display` (italic editorial accents) via `next/font/google`
- **Animations**: Framer Motion + CSS keyframes
- **Icons**: Lucide React + custom inline SVG illustrations & mascots

---

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Build for production**:
   ```bash
   npm run build
   npm run start
   ```

---

## Routes

- **`/`** — Main LensCraft landing page (Hero, Creative Disciplines, How It Works, Creator Community, Final CTA, and Footer)
- **`/login`** — Sign In & Create Account page with Client/Creator role selection and demo workspace access
- **`/dashboard`** — After-login studio workspace with Overview, Explore Creators, My Projects (+ Post Project modal), and Messages

---

## Project Structure & File Guide

```text
LensCraft/
├── app/
│   ├── globals.css           # Design tokens (light/dark CSS variables), font helpers, and wave/spin keyframes
│   ├── layout.js             # Root layout loading Inter & Playfair Display fonts and page metadata
│   ├── page.js               # Landing page composing Navbar, Hero, Services, HowItWorks, CreatorCTA, and Footer
│   ├── login/
│   │   └── page.js           # /login route: Sign In / Create Account form, role toggle, and localStorage session
│   └── dashboard/
│       └── page.js           # /dashboard route: Overview, Explore Creators, My Projects modal, and Messages inbox
│
├── components/
│   ├── Navbar.jsx            # Floating pill navbar with aperture logo, links, single "Get Started" CTA, and theme toggle
│   ├── Hero.jsx              # Central hero ("Your Vision / Starts With LensCraft"), CTAs, and mouse parallax setup
│   ├── HeroIllustrations.jsx # Floating tactile UI cards and hand-drawn SVG doodles around the hero
│   ├── WavyLandscape.jsx     # Full-width animated hand-drawn contour horizon line
│   ├── Services.jsx          # Interactive 2-column "Everything You Need to Create" discipline showcase & preview card
│   ├── HowItWorks.jsx        # 3-step "From Idea to Creation" tactile cards (01 Discover, 02 Connect, 03 Create)
│   ├── CreatorCTA.jsx        # "Good Work Deserves to Be Seen" portfolio stack + "Have Something in Mind?" Final CTA
│   └── Footer.jsx            # Slanted lime backdrop footer with floating white card, links, and peeking SVG mascots
│
├── jsconfig.json             # Path alias configuration (@/*)
├── next.config.mjs           # Next.js configuration
├── postcss.config.mjs        # PostCSS configuration for Tailwind CSS v4
└── package.json              # Project dependencies and npm scripts
```
