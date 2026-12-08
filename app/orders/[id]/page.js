"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { getOrderById } from "@/services/orderApi";

export default function OrderDetailPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    getOrderById(id).then((data) => setOrder(data));
  }, [id]);

  if (!order) {
    return (
      <DashboardLayout>
        <div className="h-[260px] animate-pulse rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]" />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <Link
        href="/orders"
        className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[var(--text-secondary)] hover:text-[var(--primary)]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Orders</span>
      </Link>

      <div className="mt-6 max-w-[820px] rounded-3xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-6 shadow-[5px_5px_0px_var(--ink-color)] sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-[var(--primary-soft)] px-3 py-1 text-[12px] font-semibold text-[var(--primary)]">
            {order.id} • {order.status.replace(/_/g, " ")}
          </span>
          <span className="font-serif-editorial text-[32px] italic text-[var(--primary)]">
            ${order.price.toLocaleString()}
          </span>
        </div>

        <h1 className="mt-4 text-[26px] font-bold">{order.title}</h1>

        <div className="mt-4 grid grid-cols-1 gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-4 sm:grid-cols-3">
          <div>
            <p className="text-[11px] uppercase text-[var(--text-muted)]">Client</p>
            <p className="mt-1 text-[14px] font-semibold">{order.clientName}</p>
          </div>
          <div>
            <p className="text-[11px] uppercase text-[var(--text-muted)]">
              Freelancer
            </p>
            <p className="mt-1 text-[14px] font-semibold">
              {order.freelancerName}
            </p>
          </div>
          <div>
            <p className="text-[11px] uppercase text-[var(--text-muted)]">
              Deadline
            </p>
            <p className="mt-1 inline-flex items-center gap-1 text-[14px] font-semibold">
              <Clock className="h-3.5 w-3.5 text-[var(--primary)]" />
              {order.deadline}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <h2 className="text-[14px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
            Requirements
          </h2>
          <p className="mt-2 text-[14.5px] leading-[1.7] text-[var(--text-secondary)]">
            {order.requirements}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3 border-t border-[var(--border-color)] pt-6">
          <Link
            href={`/workspace/${order.id}`}
            className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--btn-bg)] px-6 py-3 text-[14px] font-semibold text-[var(--btn-text)] shadow-[3px_3px_0px_var(--ink-color)]"
          >
            <span>Open Order Workspace</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
}
