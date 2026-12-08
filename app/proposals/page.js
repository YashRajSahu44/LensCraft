"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Star, Clock, ArrowUpRight } from "lucide-react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { getProposals } from "@/services/proposalApi";

export default function ProposalsPage() {
  const [proposals, setProposals] = useState([]);
  const [tab, setTab] = useState("RECEIVED");

  useEffect(() => {
    getProposals().then((data) => setProposals(data));
  }, []);

  const filtered = proposals.filter((p) => p.direction === tab);

  return (
    <DashboardLayout>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
            Proposal Management
          </p>
          <h1 className="mt-2 text-[30px] font-bold tracking-[-0.03em] sm:text-[38px]">
            Project{" "}
            <span className="font-serif-editorial font-normal italic text-[var(--primary)]">
              Proposals
            </span>
          </h1>
        </div>

        <div className="inline-flex w-fit rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-1">
          <button
            type="button"
            onClick={() => setTab("RECEIVED")}
            className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold transition-colors ${
              tab === "RECEIVED"
                ? "bg-[var(--primary)] text-white"
                : "text-[var(--text-secondary)]"
            }`}
          >
            Received (Client)
          </button>
          <button
            type="button"
            onClick={() => setTab("SENT")}
            className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold transition-colors ${
              tab === "SENT"
                ? "bg-[var(--primary)] text-white"
                : "text-[var(--text-secondary)]"
            }`}
          >
            Sent (Freelancer)
          </button>
        </div>
      </div>

      <div className="mt-8 space-y-4">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-10 text-center">
            <p className="text-[16px] font-bold">No proposals in this view</p>
          </div>
        ) : (
          filtered.map((prop) => (
            <Link
              key={prop.id}
              href={`/proposals/${prop.id}`}
              className="group flex flex-col justify-between gap-4 rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-6 shadow-[4px_4px_0px_var(--ink-color)] transition-all hover:-translate-y-0.5 sm:flex-row sm:items-center"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11.5px] text-[var(--text-muted)]">
                    {prop.id}
                  </span>
                  <span className="rounded-full bg-[var(--primary-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--primary)]">
                    {prop.status}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[12px] text-[var(--text-muted)]">
                    <Clock className="h-3.5 w-3.5" />
                    {prop.deliveryDays} days delivery
                  </span>
                </div>
                <h2 className="mt-2 text-[17px] font-bold group-hover:text-[var(--primary)]">
                  {prop.projectTitle}
                </h2>
                <p className="mt-1 flex items-center gap-2 text-[13px] text-[var(--text-secondary)]">
                  <span className="font-semibold text-[var(--text-primary)]">
                    {prop.applicantOrClient}
                  </span>
                  <span>• {prop.freelancerRole}</span>
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-[var(--primary)] text-[var(--primary)]" />
                    {prop.rating}
                  </span>
                </p>
                <p className="mt-2 line-clamp-2 text-[13.5px] text-[var(--text-secondary)]">
                  {prop.coverLetter}
                </p>
              </div>

              <div className="flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end">
                <span className="font-serif-editorial text-[26px] italic text-[var(--primary)]">
                  ${prop.proposedPrice.toLocaleString()}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-[var(--ink-color)] px-4 py-1.5 text-[12.5px] font-semibold group-hover:bg-[var(--primary)] group-hover:text-white">
                  <span>Review Proposal</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))
        )}
      </div>
    </DashboardLayout>
  );
}
