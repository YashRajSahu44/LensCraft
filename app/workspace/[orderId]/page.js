"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Clock,
  Send,
  Upload,
  CheckCircle2,
  RotateCcw,
  FileArchive,
  Star,
} from "lucide-react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { useAuth } from "@/context/AuthContext";
import { getOrderById, completeOrderSettlement } from "@/services/orderApi";
import { ORDER_STATUSES } from "@/utils/mockData";

export default function OrderWorkspacePage() {
  const { orderId } = useParams();
  const { user } = useAuth();
  const [order, setOrder] = useState(null);

  // Messaging
  const [messageInput, setMessageInput] = useState("");
  const [messages, setMessages] = useState([]);

  // Deliverables & Revision
  const [deliverables, setDeliverables] = useState([]);
  const [deliverableName, setDeliverableName] = useState("");
  const [deliveryNote, setDeliveryNote] = useState("");
  const [revisionInput, setRevisionInput] = useState("");
  const [showRevisionForm, setShowRevisionForm] = useState(false);

  // Rating & Review on Completion
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const activeMode = user?.activeMode || "CLIENT";

  useEffect(() => {
    getOrderById(orderId).then((data) => {
      setOrder(data);
      setMessages(data.messages || []);
      setDeliverables(data.deliverables || []);
    });
  }, [orderId]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!messageInput.trim()) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        sender: user?.name || "You",
        role: activeMode,
        text: messageInput.trim(),
        time: "Just now",
      },
    ]);
    setMessageInput("");
  };

  const handleSubmitDeliverable = (e) => {
    e.preventDefault();
    if (!deliverableName.trim()) return;
    setDeliverables((prev) => [
      ...prev,
      {
        id: `del-${Date.now()}`,
        name: deliverableName.trim(),
        size: "256 MB",
        note: deliveryNote.trim() || "Submitted final deliverables.",
        submittedAt: "Just now",
      },
    ]);
    setOrder((prev) => ({
      ...prev,
      status: ORDER_STATUSES.DELIVERED,
      revisionNote: undefined,
    }));
    setDeliverableName("");
    setDeliveryNote("");
  };

  const handleApproveWork = async () => {
    await completeOrderSettlement(order.id, { rating, reviewText });
    setOrder((prev) => ({ ...prev, status: ORDER_STATUSES.COMPLETED }));
  };

  const handleRequestRevision = (e) => {
    e.preventDefault();
    if (!revisionInput.trim()) return;
    setOrder((prev) => ({
      ...prev,
      status: ORDER_STATUSES.REVISION_REQUESTED,
      revisionNote: revisionInput.trim(),
    }));
    setRevisionInput("");
    setShowRevisionForm(false);
  };

  if (!order) {
    return (
      <DashboardLayout>
        <div className="h-[360px] animate-pulse rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]" />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/orders"
          className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[var(--text-secondary)] hover:text-[var(--primary)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to My Orders</span>
        </Link>

        <span className="rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--primary-soft)] px-4 py-1 text-[12px] font-bold text-[var(--primary)]">
          Viewing as {activeMode} (switch in top bar)
        </span>
      </div>

      {/* Order Header Card */}
      <div className="mt-5 rounded-3xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-6 shadow-[5px_5px_0px_var(--ink-color)]">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[12px] font-semibold text-[var(--text-muted)]">
                {order.id}
              </span>
              <span className="rounded-full bg-[var(--primary)] px-3 py-0.5 text-[11px] font-semibold text-white">
                {order.status.replace(/_/g, " ")}
              </span>
              <span className="inline-flex items-center gap-1 text-[12.5px] text-[var(--text-muted)]">
                <Clock className="h-3.5 w-3.5" />
                Due {order.deadline}
              </span>
            </div>
            <h1 className="mt-2 text-[24px] font-bold sm:text-[28px]">
              {order.title}
            </h1>
            <p className="mt-1 text-[13.5px] text-[var(--text-secondary)]">
              Client: <span className="font-semibold">{order.clientName}</span> •
              Freelancer:{" "}
              <span className="font-semibold">{order.freelancerName}</span>
            </p>
          </div>

          <div className="text-left md:text-right">
            <p className="text-[11px] uppercase text-[var(--text-muted)]">
              Order Value
            </p>
            <p className="font-serif-editorial text-[32px] italic text-[var(--primary)]">
              ${order.price.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Revision Alert */}
      {order.revisionNote && (
        <div className="mt-6 rounded-2xl border-[1.5px] border-orange-400 bg-orange-50 p-4 text-orange-900">
          <p className="text-[13px] font-bold uppercase tracking-wider">
            Revision Requested by Client
          </p>
          <p className="mt-1 text-[14px]">{order.revisionNote}</p>
        </div>
      )}

      {/* Main 2-Column Workspace */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Requirements, Deliverables & Approval */}
        <div className="space-y-6 lg:col-span-6">
          {/* Requirements */}
          <section className="rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-6 shadow-[4px_4px_0px_var(--ink-color)]">
            <h2 className="text-[16px] font-bold">Project Requirements</h2>
            <p className="mt-2 text-[14px] leading-[1.65] text-[var(--text-secondary)]">
              {order.requirements}
            </p>
          </section>

          {/* Deliverables List */}
          <section className="rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-6 shadow-[4px_4px_0px_var(--ink-color)]">
            <h2 className="text-[16px] font-bold">
              Deliverables ({deliverables.length})
            </h2>

            {deliverables.length === 0 ? (
              <p className="mt-3 text-[13.5px] text-[var(--text-muted)]">
                No deliverables uploaded yet.
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {deliverables.map((del) => (
                  <div
                    key={del.id}
                    className="rounded-xl border border-[var(--ink-color)] bg-[var(--bg-primary)] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-[13.5px] font-bold">
                        <FileArchive className="h-4 w-4 text-[var(--primary)]" />
                        {del.name}
                      </span>
                      <span className="text-[11.5px] text-[var(--text-muted)]">
                        {del.size}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[13px] text-[var(--text-secondary)]">
                      {del.note}
                    </p>
                    <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                      {del.submittedAt}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Freelancer Upload Deliverable Form */}
            {activeMode === "FREELANCER" &&
              order.status !== ORDER_STATUSES.COMPLETED && (
                <form
                  onSubmit={handleSubmitDeliverable}
                  className="mt-5 space-y-3 border-t border-[var(--border-color)] pt-5"
                >
                  <p className="text-[13px] font-semibold">
                    {order.status === ORDER_STATUSES.REVISION_REQUESTED
                      ? "Resubmit Deliverables"
                      : "Upload Final Deliverables"}
                  </p>
                  <input
                    type="text"
                    required
                    value={deliverableName}
                    onChange={(e) => setDeliverableName(e.target.value)}
                    placeholder="Filename (e.g. Final_Master_4K.zip)"
                    className="w-full rounded-xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-3.5 py-2 text-[13.5px] outline-none"
                  />
                  <textarea
                    rows={2}
                    value={deliveryNote}
                    onChange={(e) => setDeliveryNote(e.target.value)}
                    placeholder="Add delivery notes..."
                    className="w-full rounded-xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-3.5 py-2 text-[13.5px] outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--btn-bg)] px-5 py-2.5 text-[13px] font-semibold text-[var(--btn-text)] shadow-[2px_2px_0px_var(--ink-color)]"
                  >
                    <Upload className="h-4 w-4" />
                    <span>Submit Work</span>
                  </button>
                </form>
              )}

            {/* Client Approval / Revision Actions */}
            {activeMode === "CLIENT" &&
              order.status === ORDER_STATUSES.DELIVERED && (
                <div className="mt-5 space-y-3 border-t border-[var(--border-color)] pt-5">
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleApproveWork}
                      className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--primary)] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[2px_2px_0px_var(--ink-color)]"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Approve Work &amp; Complete</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowRevisionForm((prev) => !prev)}
                      className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-5 py-2.5 text-[13px] font-semibold"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>Request Revision</span>
                    </button>
                  </div>

                  {showRevisionForm && (
                    <form onSubmit={handleRequestRevision} className="space-y-2 pt-2">
                      <textarea
                        rows={2}
                        required
                        value={revisionInput}
                        onChange={(e) => setRevisionInput(e.target.value)}
                        placeholder="Describe what changes you'd like..."
                        className="w-full rounded-xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-3.5 py-2 text-[13.5px]"
                      />
                      <button
                        type="submit"
                        className="rounded-full bg-orange-600 px-4 py-2 text-[12.5px] font-semibold text-white"
                      >
                        Send Revision Request
                      </button>
                    </form>
                  )}
                </div>
              )}

            {/* Completed Settlement & Review */}
            {order.status === ORDER_STATUSES.COMPLETED && (
              <div className="mt-5 rounded-2xl border border-[var(--primary)] bg-[var(--primary-soft)] p-4">
                <p className="text-[13.5px] font-bold text-[var(--primary)]">
                  Order Completed • Settlement Triggered (10% Commission Applied)
                </p>
                {!reviewSubmitted ? (
                  <div className="mt-3 space-y-2.5">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setRating(n)}
                        >
                          <Star
                            className={`h-5 w-5 ${
                              n <= rating
                                ? "fill-[var(--primary)] text-[var(--primary)]"
                                : "text-[var(--text-muted)]"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      placeholder="Leave a review for this collaboration..."
                      className="w-full rounded-xl border border-[var(--ink-color)] bg-[var(--bg-card)] px-3 py-2 text-[13px]"
                    />
                    <button
                      type="button"
                      onClick={() => setReviewSubmitted(true)}
                      className="rounded-full bg-[var(--primary)] px-4 py-1.5 text-[12px] font-semibold text-white"
                    >
                      Submit Review
                    </button>
                  </div>
                ) : (
                  <p className="mt-2 text-[12.5px] font-medium">
                    Thank you! Your {rating}-star review has been published.
                  </p>
                )}
              </div>
            )}
          </section>
        </div>

        {/* Right: Workspace Messaging */}
        <div className="lg:col-span-6">
          <section className="flex h-[520px] flex-col justify-between rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-6 shadow-[4px_4px_0px_var(--ink-color)]">
            <div className="border-b border-[var(--border-color)] pb-3">
              <h2 className="text-[16px] font-bold">Workspace Messages</h2>
              <p className="text-[12px] text-[var(--text-muted)]">
                Direct channel between {order.clientName} &amp;{" "}
                {order.freelancerName}
              </p>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto py-4">
              {messages.length === 0 ? (
                <p className="text-center text-[13px] text-[var(--text-muted)]">
                  Start the conversation by sharing files or notes below.
                </p>
              ) : (
                messages.map((m) => (
                  <div
                    key={m.id}
                    className={`flex flex-col ${
                      m.role === activeMode ? "items-end" : "items-start"
                    }`}
                  >
                    <span className="mb-1 text-[10.5px] font-medium text-[var(--text-muted)]">
                      {m.sender} • {m.time}
                    </span>
                    <div
                      className={`max-w-[82%] rounded-2xl border border-[var(--ink-color)] px-4 py-2.5 text-[13.5px] ${
                        m.role === activeMode
                          ? "bg-[var(--primary)] text-white"
                          : "bg-[var(--bg-primary)] text-[var(--text-primary)]"
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                ))
              )}
            </div>

            <form
              onSubmit={sendMessage}
              className="flex gap-2 border-t border-[var(--border-color)] pt-3"
            >
              <input
                type="text"
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                placeholder="Write an update or feedback..."
                className="flex-1 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] px-4 py-2 text-[13.5px] outline-none focus:border-[var(--primary)]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--btn-bg)] px-5 py-2 text-[13px] font-semibold text-[var(--btn-text)]"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Send</span>
              </button>
            </form>
          </section>
        </div>
      </div>
    </DashboardLayout>
  );
}
