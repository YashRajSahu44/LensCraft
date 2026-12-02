"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Aperture,
  Plus,
  Search,
  Star,
  CheckCircle2,
  FolderKanban,
  Users,
  MessageSquare,
  LogOut,
  Moon,
  Sun,
  X,
  Send,
  Bookmark,
} from "lucide-react";

const initialCreators = [
  {
    id: 1,
    name: "Maya Lin",
    initials: "ML",
    bg: "#fde68a",
    fg: "#78350f",
    role: "Editorial Photographer",
    discipline: "Photography",
    location: "Tokyo",
    rate: "$140/hr",
    rating: "4.9",
    shoots: 48,
    available: true,
  },
  {
    id: 2,
    name: "Devon Brooks",
    initials: "DB",
    bg: "#bbf7d0",
    fg: "#14532d",
    role: "Lead Video Editor",
    discipline: "Video Editing",
    location: "London",
    rate: "$125/hr",
    rating: "5.0",
    shoots: 63,
    available: true,
  },
  {
    id: 3,
    name: "Sora Takahashi",
    initials: "ST",
    bg: "#bfdbfe",
    fg: "#1e3a8a",
    role: "Director of Photography",
    discipline: "Cinematography",
    location: "Kyoto",
    rate: "$190/hr",
    rating: "4.9",
    shoots: 34,
    available: true,
  },
  {
    id: 4,
    name: "Elena Rostova",
    initials: "ER",
    bg: "#fbcfe8",
    fg: "#831843",
    role: "Colorist & Retoucher",
    discipline: "Photo Retouching",
    location: "Berlin",
    rate: "$110/hr",
    rating: "4.8",
    shoots: 92,
    available: false,
  },
  {
    id: 5,
    name: "Kieran Vance",
    initials: "KV",
    bg: "#ddd6fe",
    fg: "#4c1d95",
    role: "Motion Designer",
    discipline: "Motion Graphics",
    location: "New York",
    rate: "$150/hr",
    rating: "4.9",
    shoots: 41,
    available: true,
  },
];

const initialProjects = [
  {
    id: 101,
    title: "Autumn Lookbook Shoot",
    discipline: "Photography",
    creator: "Maya Lin",
    budget: "$2,400",
    due: "Dec 14",
    status: "Proof Ready",
  },
  {
    id: 102,
    title: "Product Launch Reel (4K)",
    discipline: "Video Editing",
    creator: "Devon Brooks",
    budget: "$1,850",
    due: "Dec 18",
    status: "In Progress",
  },
  {
    id: 103,
    title: "Studio Portrait Retouch",
    discipline: "Photo Retouching",
    creator: "Elena Rostova",
    budget: "$680",
    due: "Dec 21",
    status: "Scheduled",
  },
];

const initialThreads = [
  {
    id: "t1",
    creator: "Maya Lin",
    initials: "ML",
    discipline: "Photography",
    messages: [
      {
        from: "them",
        text: "Uploaded 32 color-graded selects from yesterday's golden hour session.",
        time: "2:14 PM",
      },
      {
        from: "me",
        text: "Looking great! Reviewing frame 02A and 09B now.",
        time: "2:18 PM",
      },
    ],
  },
  {
    id: "t2",
    creator: "Devon Brooks",
    initials: "DB",
    discipline: "Video Editing",
    messages: [
      {
        from: "them",
        text: "First 60fps cut is on the timeline—let me know your pacing notes.",
        time: "11:40 AM",
      },
    ],
  },
];

const disciplines = [
  "All",
  "Photography",
  "Video Editing",
  "Cinematography",
  "Photo Retouching",
  "Motion Graphics",
];

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState({ name: "Maya", role: "client" });
  const [tab, setTab] = useState("overview");
  const [dark, setDark] = useState(false);

  const [projects, setProjects] = useState(initialProjects);
  const [savedIds, setSavedIds] = useState([1]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDiscipline, setActiveDiscipline] = useState("All");

  // Post Project Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDiscipline, setNewDiscipline] = useState("Photography");
  const [newBudget, setNewBudget] = useState("$1,500");

  // Messages
  const [threads, setThreads] = useState(initialThreads);
  const [activeThreadId, setActiveThreadId] = useState("t1");
  const [replyText, setReplyText] = useState("");

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    try {
      const raw = localStorage.getItem("lenscraft_user");
      if (raw) {
        setUser(JSON.parse(raw));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  const handleSignOut = () => {
    localStorage.removeItem("lenscraft_user");
    router.push("/login");
  };

  const toggleSaved = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const approveProof = (id) => {
    setProjects((prev) =>
      prev.map((proj) =>
        proj.id === id ? { ...proj, status: "Completed" } : proj
      )
    );
  };

  const handleCreateProject = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setProjects((prev) => [
      {
        id: Date.now(),
        title: newTitle.trim(),
        discipline: newDiscipline,
        creator: "Open Brief",
        budget: newBudget.trim() || "$1,200",
        due: "Dec 28",
        status: "Scheduled",
      },
      ...prev,
    ]);
    setNewTitle("");
    setModalOpen(false);
    setTab("projects");
  };

  const handleSendReply = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThreadId
          ? {
              ...t,
              messages: [
                ...t.messages,
                { from: "me", text: replyText.trim(), time: "Just now" },
              ],
            }
          : t
      )
    );
    setReplyText("");
  };

  const filteredCreators = initialCreators.filter((c) => {
    const matchesDiscipline =
      activeDiscipline === "All" || c.discipline === activeDiscipline;
    const q = searchQuery.toLowerCase();
    const matchesQuery =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.role.toLowerCase().includes(q) ||
      c.location.toLowerCase().includes(q);
    return matchesDiscipline && matchesQuery;
  });

  const activeThread =
    threads.find((t) => t.id === activeThreadId) || threads[0];

  const navTabs = [
    { id: "overview", label: "Overview" },
    { id: "creators", label: "Explore Creators" },
    { id: "projects", label: "My Projects" },
    { id: "messages", label: "Messages" },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] pb-16 text-[var(--text-primary)]">
      {/* Top Floating Workspace Navbar */}
      <header className="sticky top-4 z-40 px-4 pt-4">
        <div className="mx-auto flex max-w-[1140px] flex-wrap items-center justify-between gap-3 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] px-4 py-2 shadow-[3px_3px_0px_var(--ink-color)]">
          <Link
            href="/"
            className="flex items-center gap-2 text-[15px] font-bold tracking-tight"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--primary)] text-white">
              <Aperture className="h-4 w-4 stroke-[2]" />
            </span>
            <span>LensCraft</span>
          </Link>

          {/* Workspace Tabs */}
          <nav className="hidden items-center gap-1 md:flex">
            {navTabs.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                  tab === item.id
                    ? "bg-[var(--primary)] text-white"
                    : "text-[var(--text-secondary)] hover:bg-[var(--primary-soft)] hover:text-[var(--text-primary)]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--btn-bg)] px-3.5 py-1.5 text-[12.5px] font-semibold text-[var(--btn-text)] shadow-[2px_2px_0px_var(--ink-color)] transition-transform hover:-translate-y-0.5"
            >
              <Plus className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Post Project</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)]"
            >
              {dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              onClick={handleSignOut}
              title="Sign Out"
              className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-3 py-1.5 text-[12px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>

        {/* Mobile Tab Switcher */}
        <div className="mx-auto mt-3 flex max-w-[1140px] gap-1.5 overflow-x-auto pb-1 md:hidden">
          {navTabs.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`shrink-0 rounded-full border-[1.5px] border-[var(--ink-color)] px-3.5 py-1.5 text-[12.5px] font-medium ${
                tab === item.id
                  ? "bg-[var(--primary)] text-white"
                  : "bg-[var(--bg-card)] text-[var(--text-secondary)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Workspace Container */}
      <main className="mx-auto mt-10 max-w-[1140px] px-6">
        {/* Welcome Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
              {user.role === "creator" ? "Creator Studio" : "Client Workspace"}
            </p>
            <h1 className="mt-2 text-[32px] font-bold tracking-[-0.03em] sm:text-[40px]">
              Welcome back,{" "}
              <span className="font-serif-editorial font-normal italic text-[var(--primary)]">
                {user.name}
              </span>
            </h1>
          </div>
          <p className="text-[13.5px] text-[var(--text-secondary)]">
            {projects.length} active briefs • {savedIds.length} saved creators
          </p>
        </div>

        {/* Stat Strip */}
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: "Active Projects", value: projects.length, icon: FolderKanban },
            { label: "Curated Creators", value: initialCreators.length, icon: Users },
            {
              label: "Proofs Ready",
              value: projects.filter((p) => p.status === "Proof Ready").length,
              icon: CheckCircle2,
            },
            { label: "Messages", value: threads.length, icon: MessageSquare },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex items-center justify-between rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-4 shadow-[3px_3px_0px_var(--ink-color)]"
              >
                <div>
                  <p className="text-[12px] text-[var(--text-muted)]">
                    {stat.label}
                  </p>
                  <p className="mt-1 font-serif-editorial text-[28px] italic leading-none text-[var(--text-primary)]">
                    {stat.value}
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            );
          })}
        </div>

        {/* TAB: OVERVIEW */}
        {tab === "overview" && (
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Active Projects */}
            <div className="lg:col-span-7">
              <div className="flex items-center justify-between">
                <h2 className="text-[19px] font-bold tracking-tight">
                  Active Projects
                </h2>
                <button
                  type="button"
                  onClick={() => setTab("projects")}
                  className="text-[13px] font-medium text-[var(--primary)] hover:underline"
                >
                  View all →
                </button>
              </div>

              <div className="mt-4 space-y-4">
                {projects.map((proj) => (
                  <div
                    key={proj.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-5 shadow-[4px_4px_0px_var(--ink-color)] sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-[var(--primary-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--primary)]">
                          {proj.discipline}
                        </span>
                        <span className="text-[12px] text-[var(--text-muted)]">
                          Due {proj.due}
                        </span>
                      </div>
                      <h3 className="mt-2 text-[16px] font-bold">
                        {proj.title}
                      </h3>
                      <p className="mt-0.5 text-[13px] text-[var(--text-secondary)]">
                        Creator: {proj.creator} • {proj.budget}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      {proj.status === "Proof Ready" ? (
                        <button
                          type="button"
                          onClick={() => approveProof(proj.id)}
                          className="rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--primary)] px-4 py-1.5 text-[12px] font-semibold text-white shadow-[2px_2px_0px_var(--ink-color)]"
                        >
                          Approve Proof
                        </button>
                      ) : (
                        <span className="rounded-full border border-[var(--border-color)] bg-[var(--bg-primary)] px-3.5 py-1 text-[12px] font-medium text-[var(--text-secondary)]">
                          {proj.status}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Creators */}
            <div className="lg:col-span-5">
              <div className="flex items-center justify-between">
                <h2 className="text-[19px] font-bold tracking-tight">
                  Recommended Creators
                </h2>
                <button
                  type="button"
                  onClick={() => setTab("creators")}
                  className="text-[13px] font-medium text-[var(--primary)] hover:underline"
                >
                  Explore →
                </button>
              </div>

              <div className="mt-4 space-y-3.5">
                {initialCreators.slice(0, 3).map((creator) => {
                  const isSaved = savedIds.includes(creator.id);
                  return (
                    <div
                      key={creator.id}
                      className="flex items-center justify-between rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-4 shadow-[3px_3px_0px_var(--ink-color)]"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          style={{ backgroundColor: creator.bg, color: creator.fg }}
                          className="flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-[var(--ink-color)] font-serif-editorial text-[14px] font-semibold italic"
                        >
                          {creator.initials}
                        </div>
                        <div>
                          <p className="text-[14px] font-bold">{creator.name}</p>
                          <p className="text-[12px] text-[var(--text-muted)]">
                            {creator.role} • {creator.rate}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleSaved(creator.id)}
                        aria-label="Save creator"
                        className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                          isSaved
                            ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]"
                            : "border-[var(--border-color)] text-[var(--text-muted)] hover:border-[var(--ink-color)]"
                        }`}
                      >
                        <Bookmark className={`h-3.5 w-3.5 ${isSaved ? "fill-current" : ""}`} />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB: EXPLORE CREATORS */}
        {tab === "creators" && (
          <div className="mt-10">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div className="relative w-full max-w-[340px]">
                <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, role or city..."
                  className="w-full rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] py-2 pr-4 pl-10 text-[13.5px] outline-none focus:border-[var(--primary)]"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {disciplines.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setActiveDiscipline(d)}
                    className={`rounded-full border-[1.5px] px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                      activeDiscipline === d
                        ? "border-[var(--ink-color)] bg-[var(--primary)] text-white"
                        : "border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--ink-color)]"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCreators.map((creator) => {
                const isSaved = savedIds.includes(creator.id);
                return (
                  <div
                    key={creator.id}
                    className="flex flex-col justify-between rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-5 shadow-[4px_4px_0px_var(--ink-color)]"
                  >
                    <div>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div
                            style={{ backgroundColor: creator.bg, color: creator.fg }}
                            className="flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-[var(--ink-color)] font-serif-editorial text-[15px] font-semibold italic"
                          >
                            {creator.initials}
                          </div>
                          <div>
                            <h3 className="text-[15px] font-bold">{creator.name}</h3>
                            <p className="text-[12px] text-[var(--text-muted)]">
                              {creator.role} • {creator.location}
                            </p>
                          </div>
                        </div>

                        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--primary-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--primary)]">
                          <Star className="h-3 w-3 fill-current" />
                          {creator.rating}
                        </span>
                      </div>

                      <div className="mt-4 flex items-center justify-between text-[12.5px] text-[var(--text-secondary)]">
                        <span>{creator.discipline}</span>
                        <span className="font-semibold text-[var(--text-primary)]">
                          {creator.rate}
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center gap-2 border-t border-[var(--border-color)] pt-4">
                      <button
                        type="button"
                        onClick={() => setTab("messages")}
                        className="flex-1 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--btn-bg)] py-2 text-[12.5px] font-semibold text-[var(--btn-text)] transition-colors hover:bg-[var(--btn-hover)]"
                      >
                        Message
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSaved(creator.id)}
                        className="rounded-full border-[1.5px] border-[var(--ink-color)] px-3.5 py-2 text-[12.5px] font-medium hover:bg-[var(--primary-soft)]"
                      >
                        {isSaved ? "Saved" : "Save"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB: MY PROJECTS */}
        {tab === "projects" && (
          <div className="mt-10 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[20px] font-bold">My Projects ({projects.length})</h2>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--primary)] px-4 py-2 text-[13px] font-semibold text-white shadow-[2px_2px_0px_var(--ink-color)]"
              >
                <Plus className="h-4 w-4" />
                New Project
              </button>
            </div>

            {projects.map((proj) => (
              <div
                key={proj.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-5 shadow-[4px_4px_0px_var(--ink-color)] sm:flex-row sm:items-center"
              >
                <div>
                  <span className="rounded-full bg-[var(--primary-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--primary)]">
                    {proj.discipline}
                  </span>
                  <h3 className="mt-2 text-[17px] font-bold">{proj.title}</h3>
                  <p className="mt-0.5 text-[13px] text-[var(--text-secondary)]">
                    Assigned: {proj.creator} • Budget: {proj.budget} • Due {proj.due}
                  </p>
                </div>

                <span className="inline-flex w-fit items-center rounded-full border border-[var(--ink-color)] bg-[var(--bg-primary)] px-4 py-1.5 text-[12.5px] font-semibold">
                  {proj.status}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* TAB: MESSAGES */}
        {tab === "messages" && (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-4">
              {threads.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveThreadId(t.id)}
                  className={`flex w-full items-center gap-3 rounded-2xl border-[1.5px] border-[var(--ink-color)] p-4 text-left transition-all ${
                    activeThreadId === t.id
                      ? "bg-[var(--primary-soft)] shadow-[3px_3px_0px_var(--ink-color)]"
                      : "bg-[var(--bg-card)] hover:bg-[var(--primary-soft)]"
                  }`}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] font-serif-editorial text-[14px] font-semibold italic">
                    {t.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[14px] font-bold">{t.creator}</p>
                    <p className="truncate text-[12px] text-[var(--text-muted)]">
                      {t.messages[t.messages.length - 1]?.text}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            <div className="flex h-[380px] flex-col justify-between rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-5 shadow-[4px_4px_0px_var(--ink-color)] lg:col-span-8">
              <div className="border-b border-[var(--border-color)] pb-3">
                <p className="text-[15px] font-bold">{activeThread.creator}</p>
                <p className="text-[12px] text-[var(--text-muted)]">
                  {activeThread.discipline}
                </p>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto py-4">
                {activeThread.messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`flex flex-col ${
                      m.from === "me" ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`max-w-[78%] rounded-2xl border border-[var(--ink-color)] px-4 py-2.5 text-[13.5px] ${
                        m.from === "me"
                          ? "bg-[var(--primary)] text-white"
                          : "bg-[var(--bg-primary)] text-[var(--text-primary)]"
                      }`}
                    >
                      {m.text}
                    </div>
                    <span className="mt-1 text-[10px] text-[var(--text-muted)]">
                      {m.time}
                    </span>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSendReply} className="flex gap-2 pt-2">
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Write a note or feedback..."
                  className="flex-1 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-4 py-2 text-[13.5px] outline-none focus:border-[var(--primary)]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--primary)] px-4 py-2 text-[13px] font-semibold text-white"
                >
                  <Send className="h-3.5 w-3.5" />
                  Send
                </button>
              </form>
            </div>
          </div>
        )}
      </main>

      {/* Post a Project Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ scale: 0.95, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 12 }}
              className="w-full max-w-[440px] rounded-3xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-6 shadow-[6px_6px_0px_var(--ink-color)]"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-[19px] font-bold">Post a New Project</h3>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full p-1 hover:bg-[var(--primary-soft)]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleCreateProject} className="mt-5 space-y-4">
                <div>
                  <label className="block text-[13px] font-medium">
                    Project Title
                  </label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. Summer Campaign Film"
                    className="mt-1.5 w-full rounded-xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-[14px] outline-none focus:border-[var(--primary)]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[13px] font-medium">
                      Discipline
                    </label>
                    <select
                      value={newDiscipline}
                      onChange={(e) => setNewDiscipline(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-3 py-2.5 text-[13.5px] outline-none"
                    >
                      {disciplines.slice(1).map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium">
                      Budget
                    </label>
                    <input
                      type="text"
                      value={newBudget}
                      onChange={(e) => setNewBudget(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-[14px] outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--btn-bg)] py-3 text-[14px] font-semibold text-[var(--btn-text)] shadow-[3px_3px_0px_var(--ink-color)]"
                >
                  Publish Project Brief
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
