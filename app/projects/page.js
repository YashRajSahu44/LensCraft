"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, Calendar, Plus, ArrowUpRight, FileText } from "lucide-react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { getProjects } from "@/services/projectApi";
import { CATEGORIES } from "@/utils/mockData";

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    getProjects().then((data) => {
      setProjects(data);
      setLoading(false);
    });
  }, []);

  const filtered = projects.filter((p) => {
    const matchesCat = category === "All" || p.category === category;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.skills.some((sk) => sk.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  return (
    <DashboardLayout>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
            Project Marketplace
          </p>
          <h1 className="mt-2 text-[30px] font-bold tracking-[-0.03em] sm:text-[38px]">
            Browse{" "}
            <span className="font-serif-editorial font-normal italic text-[var(--primary)]">
              Open Briefs
            </span>
          </h1>
        </div>

        <Link
          href="/create-project"
          className="inline-flex w-fit items-center gap-2 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--btn-bg)] px-5 py-2.5 text-[13px] font-semibold text-[var(--btn-text)] shadow-[3px_3px_0px_var(--ink-color)]"
        >
          <Plus className="h-4 w-4" />
          <span>Post a Project</span>
        </Link>
      </div>

      {/* Search & Category Pills */}
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-[340px]">
          <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects or skills..."
            className="w-full rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] py-2.5 pr-4 pl-10 text-[13.5px] outline-none focus:border-[var(--primary)]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full border-[1.5px] px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                category === cat
                  ? "border-[var(--ink-color)] bg-[var(--primary)] text-white"
                  : "border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--ink-color)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="mt-8 space-y-4">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-[150px] animate-pulse rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]"
            />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-10 text-center">
          <p className="text-[16px] font-bold">No open briefs match your filter</p>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {filtered.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className="group flex flex-col justify-between gap-5 rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-6 shadow-[4px_4px_0px_var(--ink-color)] transition-all hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_var(--ink-color)] md:flex-row md:items-center"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-[var(--primary-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--primary)]">
                    {project.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[12px] text-[var(--text-muted)]">
                    <Calendar className="h-3.5 w-3.5" />
                    Deadline {project.deadline}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[12px] text-[var(--text-muted)]">
                    <FileText className="h-3.5 w-3.5" />
                    {project.proposalsCount} proposals
                  </span>
                </div>

                <h2 className="mt-2.5 text-[19px] font-bold group-hover:text-[var(--primary)]">
                  {project.title}
                </h2>
                <p className="mt-1.5 line-clamp-2 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                  {project.description}
                </p>

                <div className="mt-3.5 flex flex-wrap items-center gap-2">
                  {project.skills.map((sk) => (
                    <span
                      key={sk}
                      className="rounded-full border border-[var(--border-color)] bg-[var(--bg-primary)] px-2.5 py-0.5 text-[11px]"
                    >
                      {sk}
                    </span>
                  ))}
                  <span className="text-[12px] text-[var(--text-muted)]">
                    • Client: {project.client.name} ({project.client.location})
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 items-center justify-between gap-4 md:flex-col md:items-end">
                <div className="md:text-right">
                  <p className="text-[11px] uppercase text-[var(--text-muted)]">
                    Budget
                  </p>
                  <p className="font-serif-editorial text-[28px] italic leading-none text-[var(--primary)]">
                    ${project.budget.toLocaleString()}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-4 py-1.5 text-[12.5px] font-semibold group-hover:bg-[var(--primary)] group-hover:text-white">
                  <span>View &amp; Apply</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
