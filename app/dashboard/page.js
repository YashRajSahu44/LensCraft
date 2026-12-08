"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Compass,
  PlusCircle,
  FolderSearch,
  FilePlus2,
  ShoppingBag,
  CheckCircle2,
  FileText,
  Wallet,
  ArrowUpRight,
  Clock,
  Activity,
} from "lucide-react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { useAuth } from "@/context/AuthContext";
import {
  ORDER_STATUSES,
  mockDashboardStats,
  mockOrders,
  mockProposals,
  mockRecentActivity,
} from "@/utils/mockData";

const quickActions = [
  {
    title: "Explore Services",
    description: "Browse curated photography, editing & motion packages.",
    href: "/services",
    icon: Compass,
    accent: "bg-[var(--primary)] text-white",
  },
  {
    title: "Create Service",
    description: "Publish a new tiered service offering for clients.",
    href: "/create-service",
    icon: PlusCircle,
    accent: "bg-[var(--primary-soft)] text-[var(--primary)]",
  },
  {
    title: "Browse Projects",
    description: "Find open creative briefs and submit your proposal.",
    href: "/projects",
    icon: FolderSearch,
    accent: "bg-[var(--primary-soft)] text-[var(--primary)]",
  },
  {
    title: "Post a Project",
    description: "Describe your vision, budget and timeline to hire talent.",
    href: "/create-project",
    icon: FilePlus2,
    accent: "bg-[var(--primary)] text-white",
  },
];

const statusBadgeStyles = {
  [ORDER_STATUSES.PENDING_PAYMENT]:
    "border-amber-400 bg-amber-50 text-amber-800",
  [ORDER_STATUSES.ACTIVE]:
    "border-sky-400 bg-sky-50 text-sky-800",
  [ORDER_STATUSES.IN_PROGRESS]:
    "border-[var(--ink-color)] bg-[var(--primary-soft)] text-[var(--primary)]",
  [ORDER_STATUSES.DELIVERED]:
    "border-[var(--ink-color)] bg-[var(--primary)] text-white",
  [ORDER_STATUSES.REVISION_REQUESTED]:
    "border-orange-400 bg-orange-50 text-orange-800",
  [ORDER_STATUSES.COMPLETED]:
    "border-emerald-500 bg-emerald-50 text-emerald-800",
  [ORDER_STATUSES.CANCELLED]:
    "border-neutral-300 bg-neutral-100 text-neutral-600",
  [ORDER_STATUSES.PAYMENT_FAILED]:
    "border-red-400 bg-red-50 text-red-700",
};

export default function DashboardPage() {
  const { user } = useAuth();
  const [orderFilter, setOrderFilter] = useState("ALL");

  const activeMode = user?.activeMode || "CLIENT";

  const filteredOrders = mockOrders.filter((order) => {
    if (orderFilter === "ALL") return true;
    return order.rolePerspective === orderFilter;
  });

  return (
    <DashboardLayout>
      {/* Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
      >
        <div>
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
            {activeMode === "FREELANCER"
              ? "Freelancer Studio"
              : "Client Workspace"}
          </p>
          <h1 className="mt-2 text-[30px] font-bold tracking-[-0.03em] sm:text-[38px]">
            Welcome back,{" "}
            <span className="font-serif-editorial font-normal italic text-[var(--primary)]">
              {user?.name || "Maya Lin"}
            </span>
          </h1>
          <p className="mt-1.5 text-[14.5px] text-[var(--text-secondary)]">
            {activeMode === "FREELANCER"
              ? "Track your active deliverables, incoming briefs, and studio settlements."
              : "Manage your active orders, review proposals, and commission new work."}
          </p>
        </div>

        <Link
          href="/orders"
          className="inline-flex w-fit items-center gap-2 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] px-4 py-2 text-[13px] font-semibold shadow-[2px_2px_0px_var(--ink-color)] transition-transform hover:-translate-y-0.5"
        >
          <span>View All Orders</span>
          <ArrowUpRight className="h-4 w-4 text-[var(--primary)]" />
        </Link>
      </motion.div>

      {/* KPI / Overview Stat Cards */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-5 shadow-[4px_4px_0px_var(--ink-color)]">
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-medium text-[var(--text-muted)]">
              Active Orders
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
              <ShoppingBag className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 font-serif-editorial text-[34px] italic leading-none">
            {mockDashboardStats.activeOrders}
          </p>
          <p className="mt-2 text-[12px] text-[var(--text-secondary)]">
            2 deliverables due this week
          </p>
        </div>

        <div className="rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-5 shadow-[4px_4px_0px_var(--ink-color)]">
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-medium text-[var(--text-muted)]">
              Completed Orders
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
              <CheckCircle2 className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 font-serif-editorial text-[34px] italic leading-none">
            {mockDashboardStats.completedOrders}
          </p>
          <p className="mt-2 text-[12px] text-[var(--text-secondary)]">
            100% on-time approval rate
          </p>
        </div>

        <div className="rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-5 shadow-[4px_4px_0px_var(--ink-color)]">
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-medium text-[var(--text-muted)]">
              Pending Proposals
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
              <FileText className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 font-serif-editorial text-[34px] italic leading-none">
            {mockDashboardStats.pendingProposals}
          </p>
          <p className="mt-2 text-[12px] text-[var(--text-secondary)]">
            3 received • 2 submitted
          </p>
        </div>

        <div className="rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-5 shadow-[4px_4px_0px_var(--ink-color)]">
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-medium text-[var(--text-muted)]">
              Earnings Overview
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--primary)] text-white">
              <Wallet className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <p className="font-serif-editorial text-[34px] italic leading-none">
              ${mockDashboardStats.earnings.total.toLocaleString()}
            </p>
            <span className="rounded-full bg-[var(--primary-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--primary)]">
              {mockDashboardStats.earnings.monthlyDelta}
            </span>
          </div>
          <p className="mt-2 text-[12px] text-[var(--text-secondary)]">
            ${mockDashboardStats.earnings.available.toLocaleString()} available •{" "}
            ${mockDashboardStats.earnings.pending.toLocaleString()} pending
          </p>
        </div>
      </div>

      {/* Quick Action Cards */}
      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-[18px] font-bold tracking-tight">Quick Actions</h2>
          <span className="text-[12px] text-[var(--text-muted)]">
            Act as Client or Freelancer anytime
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.title}
                href={action.href}
                className="group flex flex-col justify-between rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-5 shadow-[4px_4px_0px_var(--ink-color)] transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0px_var(--ink-color)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--ink-color)] ${action.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--primary)]" />
                  </div>
                  <h3 className="mt-4 text-[16px] font-bold">{action.title}</h3>
                  <p className="mt-1 text-[13px] leading-[1.55] text-[var(--text-secondary)]">
                    {action.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Orders + Proposals & Activity Grid */}
      <div className="mt-10 grid grid-cols-1 gap-8 xl:grid-cols-12">
        {/* Active & Recent Orders */}
        <section className="xl:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[18px] font-bold tracking-tight">
              Orders Overview
            </h2>
            <div className="inline-flex rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-0.5">
              {[
                { id: "ALL", label: "All" },
                { id: "CLIENT", label: "As Client" },
                { id: "FREELANCER", label: "As Freelancer" },
              ].map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setOrderFilter(pill.id)}
                  className={`rounded-full px-3 py-1 text-[11.5px] font-semibold transition-colors ${
                    orderFilter === pill.id
                      ? "bg-[var(--primary)] text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-3.5">
            {filteredOrders.map((order) => (
              <div
                key={order.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-5 shadow-[3px_3px_0px_var(--ink-color)] sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11.5px] font-semibold text-[var(--text-muted)]">
                      {order.id}
                    </span>
                    <span className="rounded-full bg-[var(--primary-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--primary)]">
                      {order.serviceCategory}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold ${
                        statusBadgeStyles[order.status] ||
                        "border-[var(--border-color)] text-[var(--text-secondary)]"
                      }`}
                    >
                      {order.status.replace(/_/g, " ")}
                    </span>
                  </div>
                  <h3 className="mt-2 truncate text-[15.5px] font-bold">
                    {order.title}
                  </h3>
                  <p className="mt-1 flex flex-wrap items-center gap-3 text-[12.5px] text-[var(--text-secondary)]">
                    <span>Client: {order.clientName}</span>
                    <span>•</span>
                    <span>Creator: {order.freelancerName}</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      Due {order.deadline}
                    </span>
                  </p>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end">
                  <span className="font-serif-editorial text-[22px] italic text-[var(--text-primary)]">
                    ${order.price.toLocaleString()}
                  </span>
                  <Link
                    href={`/workspace/${order.id}`}
                    className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-3.5 py-1 text-[12px] font-semibold transition-colors hover:bg-[var(--primary)] hover:text-white"
                  >
                    <span>Open Workspace</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Right Column: Pending Proposals + Recent Activity */}
        <div className="space-y-8 xl:col-span-5">
          {/* Pending Proposals */}
          <section>
            <div className="flex items-center justify-between">
              <h2 className="text-[18px] font-bold tracking-tight">
                Pending Proposals
              </h2>
              <Link
                href="/proposals"
                className="text-[13px] font-medium text-[var(--primary)] hover:underline"
              >
                Manage →
              </Link>
            </div>

            <div className="mt-4 space-y-3">
              {mockProposals.map((prop) => (
                <Link
                  key={prop.id}
                  href={`/proposals/${prop.id}`}
                  className="flex items-center justify-between gap-3 rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-4 shadow-[3px_3px_0px_var(--ink-color)] transition-transform hover:-translate-y-0.5"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[var(--primary-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--primary)]">
                        {prop.direction}
                      </span>
                      <span className="text-[11.5px] text-[var(--text-muted)]">
                        {prop.deliveryDays} days
                      </span>
                    </div>
                    <p className="mt-1.5 truncate text-[14px] font-bold">
                      {prop.projectTitle}
                    </p>
                    <p className="text-[12px] text-[var(--text-secondary)]">
                      {prop.applicantOrClient}
                    </p>
                  </div>
                  <span className="shrink-0 font-serif-editorial text-[20px] italic text-[var(--text-primary)]">
                    ${prop.proposedPrice.toLocaleString()}
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Recent Activity */}
          <section>
            <div className="flex items-center justify-between">
              <h2 className="text-[18px] font-bold tracking-tight">
                Recent Activity
              </h2>
              <Activity className="h-4 w-4 text-[var(--primary)]" />
            </div>

            <div className="mt-4 divide-y divide-[var(--border-color)] rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] px-4 shadow-[3px_3px_0px_var(--ink-color)]">
              {mockRecentActivity.map((item) => (
                <div key={item.id} className="py-3.5">
                  <p className="text-[13.5px] font-medium text-[var(--text-primary)]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-[var(--text-muted)]">
                    {item.meta}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </DashboardLayout>
  );
}
