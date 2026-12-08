"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, FileText, Calendar, Trash2 } from "lucide-react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { getProjects } from "@/services/projectApi";

export default function MyProjectsPage() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    getProjects().then((data) => setProjects(data));
  }, []);

  const handleDelete = (id) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
            Client Briefs
          </p>
          <h1 className="mt-2 text-[30px] font-bold tracking-[-0.03em] sm:text-[38px]">
            My{" "}
            <span className="font-serif-editorial font-normal italic text-[var(--primary)]">
              Projects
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

      <div className="mt-8 space-y-4">
        {projects.map((project) => (
          <div
            key={project.id}
            className="flex flex-col justify-between gap-4 rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-5 shadow-[4px_4px_0px_var(--ink-color)] sm:flex-row sm:items-center"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[var(--primary-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--primary)]">
                  {project.category}
                </span>
                <span className="rounded-full border border-emerald-500 bg-emerald-50 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-700">
                  {project.status}
                </span>
              </div>
              <h2 className="mt-2 text-[17px] font-bold">{project.title}</h2>
              <p className="mt-1 flex flex-wrap items-center gap-3 text-[13px] text-[var(--text-secondary)]">
                <span>Budget: ${project.budget.toLocaleString()}</span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  Due {project.deadline}
                </span>
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/proposals"
                className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-4 py-1.5 text-[12.5px] font-semibold hover:bg-[var(--primary)] hover:text-white"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Review Proposals ({project.proposalsCount})</span>
              </Link>
              <button
                type="button"
                onClick={() => handleDelete(project.id)}
                aria-label="Delete project"
                className="rounded-full border border-red-300 p-2 text-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
