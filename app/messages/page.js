"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Send, ArrowUpRight } from "lucide-react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { getOrders } from "@/services/orderApi";

export default function MessagesPage() {
  const [orders, setOrders] = useState([]);
  const [activeId, setActiveId] = useState("");
  const [reply, setReply] = useState("");

  useEffect(() => {
    getOrders().then((data) => {
      setOrders(data);
      if (data[0]) setActiveId(data[0].id);
    });
  }, []);

  const activeOrder = orders.find((o) => o.id === activeId) || orders[0];

  const handleSend = (e) => {
    e.preventDefault();
    if (!reply.trim() || !activeOrder) return;
    setOrders((prev) =>
      prev.map((o) =>
        o.id === activeOrder.id
          ? {
              ...o,
              messages: [
                ...(o.messages || []),
                {
                  id: `msg-${Date.now()}`,
                  sender: "You",
                  role: "CLIENT",
                  text: reply.trim(),
                  time: "Just now",
                },
              ],
            }
          : o
      )
    );
    setReply("");
  };

  return (
    <DashboardLayout>
      <div>
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
          Order Communications
        </p>
        <h1 className="mt-2 text-[30px] font-bold tracking-[-0.03em] sm:text-[38px]">
          Workspace{" "}
          <span className="font-serif-editorial font-normal italic text-[var(--primary)]">
            Messages
          </span>
        </h1>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-4">
          {orders.map((order) => (
            <button
              key={order.id}
              type="button"
              onClick={() => setActiveId(order.id)}
              className={`w-full rounded-2xl border-[1.5px] border-[var(--ink-color)] p-4 text-left transition-all ${
                activeId === order.id
                  ? "bg-[var(--primary-soft)] shadow-[3px_3px_0px_var(--ink-color)]"
                  : "bg-[var(--bg-card)] hover:bg-[var(--primary-soft)]"
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                <span>{order.id}</span>
                <span>{order.status.replace(/_/g, " ")}</span>
              </div>
              <p className="mt-1 truncate text-[14.5px] font-bold">
                {order.title}
              </p>
              <p className="text-[12px] text-[var(--text-secondary)]">
                {order.freelancerName} ↔ {order.clientName}
              </p>
            </button>
          ))}
        </div>

        <div className="flex h-[460px] flex-col justify-between rounded-3xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-6 shadow-[4px_4px_0px_var(--ink-color)] lg:col-span-8">
          {activeOrder ? (
            <>
              <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3">
                <div>
                  <p className="text-[16px] font-bold">{activeOrder.title}</p>
                  <p className="text-[12px] text-[var(--text-muted)]">
                    {activeOrder.id} • {activeOrder.freelancerName}
                  </p>
                </div>
                <Link
                  href={`/workspace/${activeOrder.id}`}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--ink-color)] px-3.5 py-1.5 text-[12px] font-semibold hover:bg-[var(--primary)] hover:text-white"
                >
                  <span>Full Workspace</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto py-4">
                {(activeOrder.messages || []).length === 0 ? (
                  <p className="text-center text-[13px] text-[var(--text-muted)]">
                    No messages yet in this order thread.
                  </p>
                ) : (
                  activeOrder.messages.map((m) => (
                    <div
                      key={m.id}
                      className={`flex flex-col ${
                        m.sender === "You" || m.role === "CLIENT"
                          ? "items-end"
                          : "items-start"
                      }`}
                    >
                      <span className="mb-1 text-[10.5px] text-[var(--text-muted)]">
                        {m.sender} • {m.time}
                      </span>
                      <div
                        className={`max-w-[78%] rounded-2xl border border-[var(--ink-color)] px-4 py-2.5 text-[13.5px] ${
                          m.sender === "You" || m.role === "CLIENT"
                            ? "bg-[var(--primary)] text-white"
                            : "bg-[var(--bg-primary)]"
                        }`}
                      >
                        {m.text}
                      </div>
                    </div>
                  ))
                )}
              </div>

              <form onSubmit={handleSend} className="flex gap-2 pt-2">
                <input
                  type="text"
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  placeholder="Write a message..."
                  className="flex-1 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-4 py-2 text-[13.5px] outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--btn-bg)] px-5 py-2 text-[13px] font-semibold text-[var(--btn-text)]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Send</span>
                </button>
              </form>
            </>
          ) : null}
        </div>
      </div>
    </DashboardLayout>
  );
}
