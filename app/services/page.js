"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, Star, Clock, ArrowUpRight, Plus } from "lucide-react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { getServices } from "@/services/serviceApi";
import { CATEGORIES } from "@/utils/mockData";

export default function ServicesPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("recommended");

  useEffect(() => {
    let active = true;
    getServices().then((data) => {
      if (active) {
        setServices(data.filter((s) => s.status !== "UNPUBLISHED"));
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const filtered = services
    .filter((s) => {
      const matchesCat = category === "All" || s.category === category;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.freelancer.name.toLowerCase().includes(q) ||
        s.skills.some((sk) => sk.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.startingPrice - b.startingPrice;
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "delivery") return a.deliveryDays - b.deliveryDays;
      return 0;
    });

  return (
    <DashboardLayout>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
            Service Marketplace
          </p>
          <h1 className="mt-2 text-[30px] font-bold tracking-[-0.03em] sm:text-[38px]">
            Explore{" "}
            <span className="font-serif-editorial font-normal italic text-[var(--primary)]">
              Creative Services
            </span>
          </h1>
        </div>

        <Link
          href="/create-service"
          className="inline-flex w-fit items-center gap-2 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--btn-bg)] px-5 py-2.5 text-[13px] font-semibold text-[var(--btn-text)] shadow-[3px_3px_0px_var(--ink-color)]"
        >
          <Plus className="h-4 w-4" />
          <span>Publish a Service</span>
        </Link>
      </div>

      {/* Search, Category Filter & Sort Bar */}
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-[340px]">
          <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search services, skills or creators..."
            className="w-full rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] py-2.5 pr-4 pl-10 text-[13.5px] outline-none focus:border-[var(--primary)]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full border-[1.5px] px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                category === cat
                  ? "border-[var(--ink-color)] bg-[var(--primary)] text-white"
                  : "border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--ink-color)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort services"
          className="w-fit rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] px-4 py-2 text-[13px] font-medium outline-none"
        >
          <option value="recommended">Recommended</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="rating">Highest Rated</option>
          <option value="delivery">Fastest Delivery</option>
        </select>
      </div>

      {/* Service Cards Grid */}
      {loading ? (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-[260px] animate-pulse rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]"
            />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-10 text-center shadow-[4px_4px_0px_var(--ink-color)]">
          <p className="text-[16px] font-bold">No matching services found</p>
          <p className="mt-1 text-[13.5px] text-[var(--text-secondary)]">
            Try clearing your search or switching to another category.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service) => (
            <Link
              key={service.id}
              href={`/services/${service.id}`}
              className="group flex flex-col justify-between rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-6 shadow-[4px_4px_0px_var(--ink-color)] transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0px_var(--ink-color)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[var(--primary-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--primary)]">
                    {service.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold">
                    <Star className="h-3.5 w-3.5 fill-[var(--primary)] text-[var(--primary)]" />
                    {service.rating} ({service.reviewCount})
                  </span>
                </div>

                <h2 className="mt-4 text-[18px] font-bold leading-snug group-hover:text-[var(--primary)]">
                  {service.title}
                </h2>
                <p className="mt-2 line-clamp-2 text-[13.5px] leading-[1.6] text-[var(--text-secondary)]">
                  {service.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {service.skills.slice(0, 3).map((sk) => (
                    <span
                      key={sk}
                      className="rounded-full border border-[var(--border-color)] bg-[var(--bg-primary)] px-2.5 py-0.5 text-[11px] text-[var(--text-secondary)]"
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[var(--border-color)] pt-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--primary-soft)] font-serif-editorial text-[12px] font-semibold italic text-[var(--primary)]">
                    {service.freelancer.initials}
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">
                      {service.freelancer.name}
                    </p>
                    <p className="inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)]">
                      <Clock className="h-3 w-3" />
                      {service.deliveryDays}d delivery
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-[10.5px] uppercase text-[var(--text-muted)]">
                    From
                  </p>
                  <p className="inline-flex items-center gap-1 font-serif-editorial text-[22px] italic leading-none">
                    ${service.startingPrice}
                    <ArrowUpRight className="h-4 w-4 text-[var(--primary)]" />
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
