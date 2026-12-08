"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, CheckCheck, ArrowUpRight } from "lucide-react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { mockNotifications } from "@/utils/mockData";

export default function NotificationsPage() {
  const [items, setItems] = useState(mockNotifications);
  const [filter, setFilter] = useState("ALL");

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const toggleRead = (id) => {
    setItems((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const filtered = items.filter((n) => {
    if (filter === "UNREAD") return !n.read;
    return true;
  });

  return (
    <DashboardLayout>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
            Activity Feed
          </p>
          <h1 className="mt-2 text-[30px] font-bold tracking-[-0.03em] sm:text-[38px]">
            Your{" "}
            <span className="font-serif-editorial font-normal italic text-[var(--primary)]">
              Notifications
            </span>
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-0.5">
            {["ALL", "UNREAD"].map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`rounded-full px-3.5 py-1 text-[12px] font-semibold ${
                  filter === f
                    ? "bg-[var(--primary)] text-white"
                    : "text-[var(--text-secondary)]"
                }`}
              >
                {f === "ALL" ? "All" : "Unread"}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={markAllRead}
            className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] px-4 py-1.5 text-[12.5px] font-semibold hover:bg-[var(--primary-soft)]"
          >
            <CheckCheck className="h-3.5 w-3.5 text-[var(--primary)]" />
            <span>Mark all read</span>
          </button>
        </div>
      </div>

      <div className="mt-8 space-y-3">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-10 text-center">
            <Bell className="mx-auto h-8 w-8 text-[var(--primary)]" />
            <p className="mt-3 text-[15px] font-bold">You&apos;re all caught up</p>
          </div>
        ) : (
          filtered.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => toggleRead(item.id)}
              className={`flex items-start justify-between gap-4 rounded-2xl border-[1.5px] border-[var(--ink-color)] p-5 shadow-[3px_3px_0px_var(--ink-color)] transition-transform hover:-translate-y-0.5 ${
                item.read ? "bg-[var(--bg-card)]" : "bg-[var(--primary-soft)]"
              }`}
            >
              <div>
                <div className="flex items-center gap-2">
                  {!item.read && (
                    <span className="h-2 w-2 rounded-full bg-[var(--primary)]" />
                  )}
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--primary)]">
                    {item.category}
                  </span>
                  <span className="text-[11.5px] text-[var(--text-muted)]">
                    • {item.time}
                  </span>
                </div>
                <p className="mt-1.5 text-[15px] font-bold">{item.title}</p>
                <p className="mt-1 text-[13.5px] text-[var(--text-secondary)]">
                  {item.body}
                </p>
              </div>
              <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[var(--primary)]" />
            </Link>
          ))
        )}
      </div>
    </DashboardLayout>
  );
}
