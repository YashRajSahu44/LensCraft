"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Plus, X } from "lucide-react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { createProject } from "@/services/projectApi";
import { CATEGORIES } from "@/utils/mockData";

export default function CreateProjectPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Video Editing");
  const [description, setDescription] = useState("");
  const [skillInput, setSkillInput] = useState("");
  const [skills, setSkills] = useState(["4K Export", "Color Grading"]);
  const [budget, setBudget] = useState("1500");
  const [deadline, setDeadline] = useState("2026-12-28");
  const [attachments, setAttachments] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const addSkill = () => {
    const clean = skillInput.trim();
    if (clean && !skills.includes(clean)) {
      setSkills((prev) => [...prev, clean]);
      setSkillInput("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (title.trim().length < 5) {
      setError("Please enter a project title (at least 5 characters).");
      return;
    }
    if (description.trim().length < 20) {
      setError("Please describe your brief in at least 20 characters.");
      return;
    }

    setSubmitting(true);
    try {
      await createProject({
        title: title.trim(),
        category,
        description: description.trim(),
        skills,
        budget: Number(budget) || 1500,
        deadline,
        attachments: attachments
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      });
      router.push("/my-projects");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-[780px]">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
          Client Brief
        </p>
        <h1 className="mt-2 text-[30px] font-bold tracking-[-0.03em] sm:text-[38px]">
          Post a{" "}
          <span className="font-serif-editorial font-normal italic text-[var(--primary)]">
            Custom Project
          </span>
        </h1>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-6 rounded-3xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-6 shadow-[5px_5px_0px_var(--ink-color)] sm:p-8"
        >
          {error && (
            <p className="rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-[13px] font-medium text-red-700">
              {error}
            </p>
          )}

          <div>
            <label className="block text-[13px] font-semibold">Project Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Resort Campaign Video Edit & Sound Mix"
              className="mt-1.5 w-full rounded-xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-4 py-2.5 text-[14px] outline-none focus:border-[var(--primary)]"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-[13px] font-semibold">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1.5 w-full rounded-xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-[13.5px] outline-none"
              >
                {CATEGORIES.slice(1).map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[13px] font-semibold">
                Budget ($ USD)
              </label>
              <input
                type="number"
                min="50"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="mt-1.5 w-full rounded-xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-[14px] outline-none"
              />
            </div>

            <div>
              <label className="block text-[13px] font-semibold">Deadline</label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="mt-1.5 w-full rounded-xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-[14px] outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-semibold">
              Project Description
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Share deliverables, visual references, format specs, and timeline..."
              className="mt-1.5 w-full rounded-xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-4 py-2.5 text-[14px] outline-none focus:border-[var(--primary)]"
            />
          </div>

          <div>
            <label className="block text-[13px] font-semibold">
              Required Skills
            </label>
            <div className="mt-1.5 flex gap-2">
              <input
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addSkill();
                  }
                }}
                placeholder="Add skill (e.g. DaVinci Resolve)"
                className="flex-1 rounded-xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-4 py-2 text-[13.5px] outline-none"
              />
              <button
                type="button"
                onClick={addSkill}
                className="inline-flex items-center gap-1 rounded-xl border-[1.5px] border-[var(--ink-color)] bg-[var(--primary-soft)] px-4 py-2 text-[13px] font-semibold text-[var(--primary)]"
              >
                <Plus className="h-4 w-4" />
                Add
              </button>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {skills.map((sk) => (
                <span
                  key={sk}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ink-color)] bg-[var(--bg-primary)] px-3 py-1 text-[12px] font-medium"
                >
                  {sk}
                  <button
                    type="button"
                    onClick={() =>
                      setSkills((prev) => prev.filter((item) => item !== sk))
                    }
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-semibold">
              Attachments / Moodboard Links
            </label>
            <input
              type="text"
              value={attachments}
              onChange={(e) => setAttachments(e.target.value)}
              placeholder="brand-moodboard.pdf, shot-list.pdf"
              className="mt-1.5 w-full rounded-xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-4 py-2.5 text-[13.5px] outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--btn-bg)] py-3.5 text-[14px] font-semibold text-[var(--btn-text)] shadow-[3px_3px_0px_var(--ink-color)] transition-colors hover:bg-[var(--btn-hover)] disabled:opacity-60"
          >
            <span>{submitting ? "Publishing..." : "Publish Project"}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
}
