"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Paperclip, CheckCircle2 } from "lucide-react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { getProjectById } from "@/services/projectApi";
import { submitProposal } from "@/services/proposalApi";

export default function ProjectDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [project, setProject] = useState(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [proposedPrice, setProposedPrice] = useState("");
  const [deliveryDays, setDeliveryDays] = useState("5");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    getProjectById(id).then((data) => {
      setProject(data);
      setProposedPrice(String(data.budget || 1200));
    });
  }, [id]);

  const handleProposal = async (e) => {
    e.preventDefault();
    setError("");
    if (coverLetter.trim().length < 20) {
      setError("Please write a cover letter of at least 20 characters.");
      return;
    }
    await submitProposal({
      projectId: project.id,
      projectTitle: project.title,
      coverLetter: coverLetter.trim(),
      proposedPrice: Number(proposedPrice),
      deliveryDays: Number(deliveryDays),
    });
    setSubmitted(true);
  };

  if (!project) {
    return (
      <DashboardLayout>
        <div className="h-[300px] animate-pulse rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]" />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[var(--text-secondary)] hover:text-[var(--primary)]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Explore Projects</span>
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Project Brief Details */}
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-3xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-6 shadow-[4px_4px_0px_var(--ink-color)] sm:p-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-[var(--primary-soft)] px-3 py-1 text-[11.5px] font-semibold text-[var(--primary)]">
                {project.category}
              </span>
              <span className="inline-flex items-center gap-1 text-[12.5px] text-[var(--text-muted)]">
                <Calendar className="h-3.5 w-3.5" />
                Deadline {project.deadline}
              </span>
            </div>

            <h1 className="mt-4 text-[26px] font-bold tracking-[-0.03em] sm:text-[34px]">
              {project.title}
            </h1>

            <p className="mt-4 text-[15px] leading-[1.75] text-[var(--text-secondary)]">
              {project.description}
            </p>

            <div className="mt-6">
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                Required Skills
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.skills.map((sk) => (
                  <span
                    key={sk}
                    className="rounded-full border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 py-1 text-[12px] font-medium"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            {project.attachments?.length > 0 && (
              <div className="mt-6 border-t border-[var(--border-color)] pt-5">
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  Attachments
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.attachments.map((file) => (
                    <span
                      key={file}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--ink-color)] bg-[var(--bg-primary)] px-3 py-1.5 text-[12.5px] font-medium"
                    >
                      <Paperclip className="h-3.5 w-3.5 text-[var(--primary)]" />
                      {file}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Client Profile Card */}
          <div className="flex items-center justify-between rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-5 shadow-[4px_4px_0px_var(--ink-color)]">
            <div className="flex items-center gap-3.5">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--primary)] font-serif-editorial text-[15px] font-semibold italic text-white">
                {project.client.initials}
              </span>
              <div>
                <p className="text-[15px] font-bold">{project.client.name}</p>
                <p className="text-[12.5px] text-[var(--text-muted)]">
                  Client • {project.client.location}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[11px] uppercase text-[var(--text-muted)]">
                Project Budget
              </p>
              <p className="font-serif-editorial text-[26px] italic text-[var(--primary)]">
                ${project.budget.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Freelancer Submit Proposal Form */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-3xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-6 shadow-[6px_6px_0px_var(--ink-color)]">
            {submitted ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[var(--primary)]" />
                <h2 className="mt-4 text-[20px] font-bold">
                  Proposal Submitted!
                </h2>
                <p className="mt-2 text-[13.5px] text-[var(--text-secondary)]">
                  {project.client.name} has received your pitch for{" "}
                  <span className="font-semibold">${proposedPrice}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => router.push("/proposals")}
                  className="mt-6 inline-flex items-center gap-2 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--btn-bg)] px-6 py-2.5 text-[13px] font-semibold text-[var(--btn-text)] shadow-[2px_2px_0px_var(--ink-color)]"
                >
                  <span>View Sent Proposals</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleProposal} className="space-y-4">
                <h2 className="text-[19px] font-bold">Submit a Proposal</h2>
                {error && (
                  <p className="rounded-xl border border-red-300 bg-red-50 px-3.5 py-2 text-[12.5px] text-red-700">
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[12.5px] font-semibold">
                      Proposed Price ($)
                    </label>
                    <input
                      type="number"
                      min="50"
                      required
                      value={proposedPrice}
                      onChange={(e) => setProposedPrice(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-[14px] font-semibold outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[12.5px] font-semibold">
                      Delivery (Days)
                    </label>
                    <input
                      type="number"
                      min="1"
                      required
                      value={deliveryDays}
                      onChange={(e) => setDeliveryDays(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-[14px] font-semibold outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[12.5px] font-semibold">
                    Cover Letter
                  </label>
                  <textarea
                    rows={5}
                    value={coverLetter}
                    onChange={(e) => setCoverLetter(e.target.value)}
                    placeholder="Explain your creative approach, relevant shoots/edits, and timeline..."
                    className="mt-1.5 w-full rounded-xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-[13.5px] outline-none focus:border-[var(--primary)]"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--btn-bg)] py-3.5 text-[14px] font-semibold text-[var(--btn-text)] shadow-[3px_3px_0px_var(--ink-color)] transition-colors hover:bg-[var(--btn-hover)]"
                >
                  <span>Send Proposal</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
