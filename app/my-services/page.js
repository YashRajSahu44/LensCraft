"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Eye, EyeOff, Trash2, Edit3, ShoppingBag } from "lucide-react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { getServices } from "@/services/serviceApi";

export default function MyServicesPage() {
  const [services, setServices] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  useEffect(() => {
    getServices().then((data) => setServices(data));
  }, []);

  const togglePublish = (id) => {
    setServices((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              status: s.status === "PUBLISHED" ? "UNPUBLISHED" : "PUBLISHED",
            }
          : s
      )
    );
  };

  const handleDelete = (id) => {
    setServices((prev) => prev.filter((s) => s.id !== id));
  };

  const saveEdit = (id) => {
    if (!editTitle.trim()) return;
    setServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, title: editTitle.trim() } : s))
    );
    setEditingId(null);
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
            Freelancer Catalog
          </p>
          <h1 className="mt-2 text-[30px] font-bold tracking-[-0.03em] sm:text-[38px]">
            My{" "}
            <span className="font-serif-editorial font-normal italic text-[var(--primary)]">
              Services
            </span>
          </h1>
        </div>

        <Link
          href="/create-service"
          className="inline-flex w-fit items-center gap-2 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--btn-bg)] px-5 py-2.5 text-[13px] font-semibold text-[var(--btn-text)] shadow-[3px_3px_0px_var(--ink-color)]"
        >
          <Plus className="h-4 w-4" />
          <span>Create Service</span>
        </Link>
      </div>

      <div className="mt-8 space-y-4">
        {services.length === 0 ? (
          <div className="rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-10 text-center">
            <p className="text-[16px] font-bold">No services published yet</p>
            <Link
              href="/create-service"
              className="mt-4 inline-flex rounded-full bg-[var(--primary)] px-5 py-2 text-[13px] font-semibold text-white"
            >
              Create Your First Service
            </Link>
          </div>
        ) : (
          services.map((service) => (
            <div
              key={service.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-5 shadow-[4px_4px_0px_var(--ink-color)] sm:flex-row sm:items-center"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[var(--primary-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--primary)]">
                    {service.category}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold ${
                      service.status === "PUBLISHED"
                        ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                        : "border-neutral-300 bg-neutral-100 text-neutral-600"
                    }`}
                  >
                    {service.status}
                  </span>
                </div>

                {editingId === service.id ? (
                  <div className="mt-2 flex gap-2">
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="flex-1 rounded-xl border border-[var(--ink-color)] bg-[var(--bg-primary)] px-3 py-1.5 text-[14px]"
                    />
                    <button
                      type="button"
                      onClick={() => saveEdit(service.id)}
                      className="rounded-xl bg-[var(--primary)] px-3.5 py-1.5 text-[12px] font-semibold text-white"
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <h2 className="mt-2 text-[17px] font-bold">{service.title}</h2>
                )}

                <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
                  Starting at ${service.startingPrice} • {service.deliveryDays}d
                  delivery • {service.ordersCount} received orders
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href="/orders"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-color)] px-3.5 py-1.5 text-[12px] font-medium hover:border-[var(--ink-color)]"
                >
                  <ShoppingBag className="h-3.5 w-3.5 text-[var(--primary)]" />
                  <span>Orders ({service.ordersCount})</span>
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    setEditingId(service.id);
                    setEditTitle(service.title);
                  }}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border-color)] px-3 py-1.5 text-[12px] font-medium hover:border-[var(--ink-color)]"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  <span>Edit</span>
                </button>

                <button
                  type="button"
                  onClick={() => togglePublish(service.id)}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border-color)] px-3 py-1.5 text-[12px] font-medium hover:border-[var(--ink-color)]"
                >
                  {service.status === "PUBLISHED" ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" />
                      <span>Unpublish</span>
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5 text-[var(--primary)]" />
                      <span>Publish</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(service.id)}
                  aria-label="Delete service"
                  className="inline-flex items-center rounded-full border border-red-300 p-1.5 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </DashboardLayout>
  );
}
