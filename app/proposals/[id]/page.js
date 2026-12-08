"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, XCircle, Star, Clock } from "lucide-react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { getProposalById, updateProposalStatus } from "@/services/proposalApi";

export default function ProposalDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [proposal, setProposal] = useState(null);
  const [status, setStatus] = useState("PENDING");

  useEffect(() => {
    getProposalById(id).then((data) => {
      setProposal(data);
      setStatus(data.status || "PENDING");
    });
  }, [id]);

  const handleAccept = async () => {
    await updateProposalStatus(proposal.id, "ACCEPTED");
    setStatus("ACCEPTED");
    router.push(
      `/checkout?proposalId=${proposal.id}&title=${encodeURIComponent(
        proposal.projectTitle
      )}&price=${proposal.proposedPrice}&creator=${encodeURIComponent(
        proposal.applicantOrClient
      )}`
    );
  };

  const handleReject = async () => {
    await updateProposalStatus(proposal.id, "REJECTED");
    setStatus("REJECTED");
  };

  if (!proposal) {
    return (
      <DashboardLayout>
        <div className="h-[280px] animate-pulse rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]" />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <Link
        href="/proposals"
        className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[var(--text-secondary)] hover:text-[var(--primary)]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Proposals</span>
      </Link>

      <div className="mt-6 max-w-[820px] rounded-3xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-6 shadow-[5px_5px_0px_var(--ink-color)] sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-[var(--primary-soft)] px-3 py-1 text-[11.5px] font-semibold text-[var(--primary)]">
            {proposal.id} • {status}
          </span>
          <span className="font-serif-editorial text-[32px] italic text-[var(--primary)]">
            ${proposal.proposedPrice.toLocaleString()}
          </span>
        </div>

        <h1 className="mt-4 text-[26px] font-bold">{proposal.projectTitle}</h1>

        <div className="mt-3 flex flex-wrap items-center gap-4 text-[13.5px] text-[var(--text-secondary)]">
          <span className="font-semibold text-[var(--text-primary)]">
            {proposal.applicantOrClient}
          </span>
          <span>{proposal.freelancerRole}</span>
          <span className="inline-flex items-center gap-1">
            <Star className="h-4 w-4 fill-[var(--primary)] text-[var(--primary)]" />
            {proposal.rating}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-4 w-4 text-[var(--primary)]" />
            {proposal.deliveryDays} days delivery
          </span>
        </div>

        <div className="mt-6 border-t border-[var(--border-color)] pt-6">
          <h2 className="text-[14px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
            Cover Letter
          </h2>
          <p className="mt-3 text-[15px] leading-[1.75] text-[var(--text-secondary)]">
            {proposal.coverLetter}
          </p>
        </div>

        {proposal.direction === "RECEIVED" && status === "PENDING" && (
          <div className="mt-8 flex flex-wrap gap-3 border-t border-[var(--border-color)] pt-6">
            <button
              type="button"
              onClick={handleAccept}
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--btn-bg)] px-6 py-3 text-[14px] font-semibold text-[var(--btn-text)] shadow-[3px_3px_0px_var(--ink-color)]"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Accept Proposal &amp; Checkout</span>
            </button>
            <button
              type="button"
              onClick={handleReject}
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-6 py-3 text-[14px] font-semibold text-red-600 hover:bg-red-50"
            >
              <XCircle className="h-4 w-4" />
              <span>Reject Proposal</span>
            </button>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
