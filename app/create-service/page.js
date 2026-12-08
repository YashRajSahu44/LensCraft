"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Plus, X } from "lucide-react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { createService } from "@/services/serviceApi";
import { CATEGORIES } from "@/utils/mockData";

export default function CreateServicePage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Photography");
  const [description, setDescription] = useState("");
  const [skillInput, setSkillInput] = useState("");
  const [skills, setSkills] = useState(["Editorial", "Color Grading"]);
  const [imageUrls, setImageUrls] = useState("");
  const [basicPrice, setBasicPrice] = useState("350");
  const [standardPrice, setStandardPrice] = useState("700");
  const [premiumPrice, setPremiumPrice] = useState("1200");
  const [deliveryDays, setDeliveryDays] = useState("4");
  const [revisions, setRevisions] = useState("3");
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
      setError("Please enter a descriptive service title (at least 5 characters).");
      return;
    }
    if (description.trim().length < 20) {
      setError("Please provide at least 20 characters in your service description.");
      return;
    }

    setSubmitting(true);
    try {
      await createService({
        title: title.trim(),
        category,
        description: description.trim(),
        skills,
        images: imageUrls
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        startingPrice: Number(basicPrice) || 350,
        deliveryDays: Number(deliveryDays) || 4,
        revisions: Number(revisions) || 3,
        packages: {
          Basic: { price: Number(basicPrice) || 350, deliveryDays: Number(deliveryDays) || 4 },
          Standard: { price: Number(standardPrice) || 700, deliveryDays: Number(deliveryDays) + 1 },
          Premium: { price: Number(premiumPrice) || 1200, deliveryDays: Number(deliveryDays) + 3 },
        },
      });
      router.push("/my-services");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-[780px]">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
          Freelancer Studio
        </p>
        <h1 className="mt-2 text-[30px] font-bold tracking-[-0.03em] sm:text-[38px]">
          Publish a{" "}
          <span className="font-serif-editorial font-normal italic text-[var(--primary)]">
            New Service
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
            <label className="block text-[13px] font-semibold">Service Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Editorial Lookbook Photography & Color Grade"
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
                Delivery Time (Days)
              </label>
              <input
                type="number"
                min="1"
                value={deliveryDays}
                onChange={(e) => setDeliveryDays(e.target.value)}
                className="mt-1.5 w-full rounded-xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-[14px] outline-none"
              />
            </div>
            <div>
              <label className="block text-[13px] font-semibold">Revisions</label>
              <input
                type="number"
                min="0"
                value={revisions}
                onChange={(e) => setRevisions(e.target.value)}
                className="mt-1.5 w-full rounded-xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-[14px] outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-semibold">Description</label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detail your creative process, deliverables, and equipment..."
              className="mt-1.5 w-full rounded-xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-4 py-2.5 text-[14px] outline-none focus:border-[var(--primary)]"
            />
          </div>

          <div>
            <label className="block text-[13px] font-semibold">Skills &amp; Tags</label>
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
                placeholder="Add a skill (e.g. 35mm Film)"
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
                    aria-label={`Remove ${sk}`}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-semibold">
              Portfolio Image URLs (comma-separated)
            </label>
            <input
              type="text"
              value={imageUrls}
              onChange={(e) => setImageUrls(e.target.value)}
              placeholder="https://example.com/frame1.jpg, https://example.com/frame2.jpg"
              className="mt-1.5 w-full rounded-xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-4 py-2.5 text-[13.5px] outline-none"
            />
          </div>

          {/* Pricing Packages */}
          <div>
            <p className="text-[13px] font-semibold">Pricing Packages ($ USD)</p>
            <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-4">
                <label className="text-[12px] font-semibold text-[var(--text-muted)]">
                  Basic
                </label>
                <input
                  type="number"
                  min="10"
                  value={basicPrice}
                  onChange={(e) => setBasicPrice(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[var(--ink-color)] bg-[var(--bg-card)] px-3 py-2 text-[14px] font-semibold"
                />
              </div>
              <div className="rounded-2xl border border-[var(--primary)] bg-[var(--primary-soft)] p-4">
                <label className="text-[12px] font-semibold text-[var(--primary)]">
                  Standard
                </label>
                <input
                  type="number"
                  min="10"
                  value={standardPrice}
                  onChange={(e) => setStandardPrice(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[var(--ink-color)] bg-[var(--bg-card)] px-3 py-2 text-[14px] font-semibold"
                />
              </div>
              <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-4">
                <label className="text-[12px] font-semibold text-[var(--text-muted)]">
                  Premium
                </label>
                <input
                  type="number"
                  min="10"
                  value={premiumPrice}
                  onChange={(e) => setPremiumPrice(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[var(--ink-color)] bg-[var(--bg-card)] px-3 py-2 text-[14px] font-semibold"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--btn-bg)] py-3.5 text-[14px] font-semibold text-[var(--btn-text)] shadow-[3px_3px_0px_var(--ink-color)] transition-colors hover:bg-[var(--btn-hover)] disabled:opacity-60"
          >
            <span>{submitting ? "Publishing..." : "Publish Service"}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
}
