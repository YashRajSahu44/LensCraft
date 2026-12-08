"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Aperture,
  LayoutDashboard,
  Compass,
  FolderSearch,
  Briefcase,
  FolderKanban,
  FileText,
  ShoppingBag,
  MessageSquare,
  Wallet,
  Bell,
  User,
  Settings,
  LogOut,
  Menu,
  X,
  Moon,
  Sun,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const sidebarSections = [
  {
    label: "Workspace",
    items: [
      { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
      { label: "Explore Services", href: "/services", icon: Compass },
      { label: "Explore Projects", href: "/projects", icon: FolderSearch },
    ],
  },
  {
    label: "Manage",
    items: [
      { label: "My Services", href: "/my-services", icon: Briefcase },
      { label: "My Projects", href: "/my-projects", icon: FolderKanban },
      { label: "Proposals", href: "/proposals", icon: FileText },
      { label: "My Orders", href: "/orders", icon: ShoppingBag },
      { label: "Messages", href: "/messages", icon: MessageSquare },
    ],
  },
  {
    label: "Account",
    items: [
      { label: "Wallet", href: "/wallet", icon: Wallet },
      { label: "Notifications", href: "/notifications", icon: Bell },
      { label: "My Profile", href: "/profile", icon: User },
      { label: "Settings", href: "/settings", icon: Settings },
    ],
  },
];

export default function DashboardLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, isAuthenticated, logout, switchMode } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.replace("/login");
    }
  }, [loading, isAuthenticated, router]);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  if (loading || !isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <div className="flex items-center gap-3 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] px-6 py-3 shadow-[3px_3px_0px_var(--ink-color)]">
          <Aperture className="h-5 w-5 animate-spin text-[var(--primary)]" />
          <span className="text-[14px] font-medium">Loading workspace...</span>
        </div>
      </div>
    );
  }

  const activeMode = user?.activeMode || "CLIENT";

  const renderNavLinks = (onNavigate) => (
    <div className="flex flex-1 flex-col justify-between overflow-y-auto px-3 py-4">
      <div className="space-y-6">
        {sidebarSections.map((section) => (
          <div key={section.label}>
            <p className="px-3 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
              {section.label}
            </p>
            <ul className="mt-2 space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/dashboard" && pathname?.startsWith(item.href));
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      className={`flex items-center gap-3 rounded-xl px-3 py-2 text-[13.5px] font-medium transition-all ${
                        isActive
                          ? "border-[1.5px] border-[var(--ink-color)] bg-[var(--primary)] text-white shadow-[2px_2px_0px_var(--ink-color)]"
                          : "border-[1.5px] border-transparent text-[var(--text-secondary)] hover:bg-[var(--primary-soft)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0 stroke-[1.8]" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-6 border-t border-[var(--border-color)] pt-3">
        <button
          type="button"
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-[13.5px] font-medium text-[var(--text-secondary)] transition-colors hover:bg-red-500/10 hover:text-red-600"
        >
          <LogOut className="h-4 w-4 shrink-0 stroke-[1.8]" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden w-[250px] shrink-0 flex-col border-r-[1.5px] border-[var(--border-color)] bg-[var(--bg-card)] lg:flex">
        <div className="flex h-16 items-center gap-2.5 border-b border-[var(--border-color)] px-5">
          <Link href="/" className="flex items-center gap-2.5 font-bold tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--primary)] text-white">
              <Aperture className="h-4 w-4 stroke-[2]" />
            </span>
            <span className="text-[16px]">LensCraft</span>
          </Link>
        </div>
        {renderNavLinks()}
      </aside>

      {/* Mobile Drawer Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
              className="relative z-10 flex w-[260px] flex-col border-r-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)]"
            >
              <div className="flex h-16 items-center justify-between border-b border-[var(--border-color)] px-5">
                <Link
                  href="/"
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center gap-2 font-bold"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--primary)] text-white">
                    <Aperture className="h-4 w-4" />
                  </span>
                  <span>LensCraft</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close sidebar"
                  className="rounded-lg p-1 hover:bg-[var(--primary-soft)]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {renderNavLinks(() => setSidebarOpen(false))}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[var(--border-color)] bg-[var(--bg-elevated)] px-4 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>

            {/* Dual-Role Mode Switcher (Client & Freelancer) */}
            <div className="inline-flex items-center rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-0.5 shadow-[2px_2px_0px_var(--ink-color)]">
              <button
                type="button"
                onClick={() => switchMode("CLIENT")}
                className={`rounded-full px-3 py-1 text-[12px] font-semibold transition-colors ${
                  activeMode === "CLIENT"
                    ? "bg-[var(--primary)] text-white"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                Client
              </button>
              <button
                type="button"
                onClick={() => switchMode("FREELANCER")}
                className={`rounded-full px-3 py-1 text-[12px] font-semibold transition-colors ${
                  activeMode === "FREELANCER"
                    ? "bg-[var(--primary)] text-white"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                Freelancer
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/notifications"
              aria-label="Notifications"
              className="relative flex h-9 w-9 items-center justify-center rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors hover:bg-[var(--primary-soft)]"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute top-1.5 right-2 h-2 w-2 rounded-full bg-[var(--primary)]" />
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex h-9 w-9 items-center justify-center rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors hover:bg-[var(--primary-soft)]"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <Link
              href="/profile"
              className="flex items-center gap-2.5 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] py-1 pr-3 pl-1 shadow-[2px_2px_0px_var(--ink-color)]"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--primary)] font-serif-editorial text-[12px] font-semibold italic text-white">
                {user?.avatarInitials || "ML"}
              </span>
              <span className="hidden text-[13px] font-semibold sm:inline">
                {user?.name || "Maya Lin"}
              </span>
            </Link>
          </div>
        </header>

        {/* Page Body */}
        <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-8 sm:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
