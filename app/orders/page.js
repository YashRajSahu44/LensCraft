"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Clock, ArrowUpRight, CreditCard } from "lucide-react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { getOrders } from "@/services/orderApi";
import { ORDER_STATUSES } from "@/utils/mockData";

const filterTabs = [
  { id: "ALL", label: "All Orders" },
  { id: "ACTIVE_GROUP", label: "Active" },
  { id: ORDER_STATUSES.PENDING_PAYMENT, label: "Pending Payment" },
  { id: ORDER_STATUSES.IN_PROGRESS, label: "In Progress" },
  { id: ORDER_STATUSES.DELIVERED, label: "Delivered" },
  { id: ORDER_STATUSES.COMPLETED, label: "Completed" },
  { id: ORDER_STATUSES.CANCELLED, label: "Cancelled" },
];

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState("ALL");

  useEffect(() => {
    getOrders().then((data) => setOrders(data));
  }, []);

  const filtered = orders.filter((order) => {
    if (filter === "ALL") return true;
    if (filter === "ACTIVE_GROUP") {
      return [
        ORDER_STATUSES.ACTIVE,
        ORDER_STATUSES.IN_PROGRESS,
        ORDER_STATUSES.REVISION_REQUESTED,
      ].includes(order.status);
    }
    return order.status === filter;
  });

  return (
    <DashboardLayout>
      <div>
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
          Order Management
        </p>
        <h1 className="mt-2 text-[30px] font-bold tracking-[-0.03em] sm:text-[38px]">
          My{" "}
          <span className="font-serif-editorial font-normal italic text-[var(--primary)]">
            Orders
          </span>
        </h1>
      </div>

      {/* Status Filter Pills */}
      <div className="mt-8 flex flex-wrap gap-2">
        {filterTabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setFilter(t.id)}
            className={`rounded-full border-[1.5px] px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
              filter === t.id
                ? "border-[var(--ink-color)] bg-[var(--primary)] text-white"
                : "border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--ink-color)]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-8 space-y-4">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-10 text-center">
            <p className="text-[16px] font-bold">No orders in this status</p>
          </div>
        ) : (
          filtered.map((order) => (
            <div
              key={order.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-6 shadow-[4px_4px_0px_var(--ink-color)] sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[12px] font-semibold text-[var(--text-muted)]">
                    {order.id}
                  </span>
                  <span className="rounded-full bg-[var(--primary-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--primary)]">
                    {order.serviceCategory}
                  </span>
                  <span className="rounded-full border border-[var(--ink-color)] px-2.5 py-0.5 text-[10.5px] font-semibold">
                    {order.status.replace(/_/g, " ")}
                  </span>
                </div>

                <Link
                  href={`/orders/${order.id}`}
                  className="mt-2 block text-[17px] font-bold hover:text-[var(--primary)]"
                >
                  {order.title}
                </Link>

                <p className="mt-1 flex flex-wrap items-center gap-3 text-[13px] text-[var(--text-secondary)]">
                  <span>Client: {order.clientName}</span>
                  <span>•</span>
                  <span>Freelancer: {order.freelancerName}</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    Deadline {order.deadline}
                  </span>
                </p>
              </div>

              <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-end">
                <span className="font-serif-editorial text-[26px] italic text-[var(--primary)]">
                  ${order.price.toLocaleString()}
                </span>

                <div className="flex items-center gap-2">
                  {order.status === ORDER_STATUSES.PENDING_PAYMENT ? (
                    <Link
                      href={`/checkout?orderId=${order.id}&title=${encodeURIComponent(
                        order.title
                      )}&price=${order.price}&creator=${encodeURIComponent(
                        order.freelancerName
                      )}`}
                      className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--btn-bg)] px-4 py-1.5 text-[12.5px] font-semibold text-[var(--btn-text)] shadow-[2px_2px_0px_var(--ink-color)]"
                    >
                      <CreditCard className="h-3.5 w-3.5" />
                      <span>Complete Payment</span>
                    </Link>
                  ) : (
                    <Link
                      href={`/workspace/${order.id}`}
                      className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-4 py-1.5 text-[12.5px] font-semibold hover:bg-[var(--primary)] hover:text-white"
                    >
                      <span>Workspace</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </DashboardLayout>
  );
}
