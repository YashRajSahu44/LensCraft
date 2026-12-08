"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  RefreshCw,
  Star,
  MapPin,
} from "lucide-react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { getServiceById } from "@/services/serviceApi";

export default function ServiceDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [service, setService] = useState(null);
  const [selectedTier, setSelectedTier] = useState("Standard");

  useEffect(() => {
    getServiceById(id).then((data) => setService(data));
  }, [id]);

  if (!service) {
    return (
      <DashboardLayout>
        <div className="h-[320px] animate-pulse rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]" />
      </DashboardLayout>
    );
  }

  const activePackage =
    service.packages?.[selectedTier] || service.packages?.Basic;

  return (
    <DashboardLayout>
      <Link
        href="/services"
        className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[var(--text-secondary)] hover:text-[var(--primary)]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Explore Services</span>
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Description, Portfolio, Freelancer Profile & Reviews */}
        <div className="space-y-8 lg:col-span-7">
          <div>
            <span className="rounded-full bg-[var(--primary-soft)] px-3 py-1 text-[11.5px] font-semibold text-[var(--primary)]">
              {service.category}
            </span>
            <h1 className="mt-3 text-[28px] font-bold tracking-[-0.03em] sm:text-[36px]">
              {service.title}
            </h1>
            <p className="mt-4 text-[15px] leading-[1.75] text-[var(--text-secondary)]">
              {service.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {service.skills.map((sk) => (
                <span
                  key={sk}
                  className="rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-3 py-1 text-[12px] font-medium"
                >
                  {sk}
                </span>
              ))}
            </div>
          </div>

          {/* Portfolio Showcase */}
          <section className="rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-6 shadow-[4px_4px_0px_var(--ink-color)]">
            <h2 className="text-[17px] font-bold">Portfolio Highlights</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {service.portfolio.map((item) => (
                <div
                  key={item.id}
                  className="flex aspect-[4/3] flex-col justify-between rounded-xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] p-3.5"
                >
                  <span className="w-fit rounded-full bg-[var(--primary-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--primary)]">
                    {item.tag}
                  </span>
                  <p className="text-[12.5px] font-semibold">{item.label}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Freelancer Profile */}
          <section className="rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-6 shadow-[4px_4px_0px_var(--ink-color)]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--primary)] font-serif-editorial text-[16px] font-semibold italic text-white">
                  {service.freelancer.initials}
                </span>
                <div>
                  <h2 className="text-[16px] font-bold">
                    {service.freelancer.name}
                  </h2>
                  <p className="inline-flex items-center gap-1.5 text-[12.5px] text-[var(--text-muted)]">
                    <MapPin className="h-3.5 w-3.5" />
                    {service.freelancer.location} •{" "}
                    <Star className="h-3.5 w-3.5 fill-[var(--primary)] text-[var(--primary)]" />
                    {service.freelancer.rating} ({service.freelancer.reviewCount}{" "}
                    reviews)
                  </p>
                </div>
              </div>
            </div>
            <p className="mt-4 text-[14px] leading-[1.65] text-[var(--text-secondary)]">
              {service.freelancer.bio}
            </p>
          </section>

          {/* Reviews */}
          <section className="rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-6 shadow-[4px_4px_0px_var(--ink-color)]">
            <h2 className="text-[17px] font-bold">Client Reviews</h2>
            {service.reviews.length === 0 ? (
              <p className="mt-3 text-[13.5px] text-[var(--text-muted)]">
                No written reviews yet for this package.
              </p>
            ) : (
              <div className="mt-4 space-y-4">
                {service.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="border-t border-[var(--border-color)] pt-4 first:border-t-0 first:pt-0"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[13.5px] font-bold">
                        {rev.author}
                      </span>
                      <span className="text-[11.5px] text-[var(--text-muted)]">
                        {rev.date}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[13.5px] text-[var(--text-secondary)]">
                      {rev.comment}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right: Tiered Pricing Packages & Checkout CTA */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-3xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-6 shadow-[6px_6px_0px_var(--ink-color)]">
            {/* Package Tabs */}
            <div className="grid grid-cols-3 gap-1.5 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] p-1">
              {["Basic", "Standard", "Premium"].map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setSelectedTier(tier)}
                  className={`rounded-full py-2 text-[12.5px] font-semibold transition-colors ${
                    selectedTier === tier
                      ? "bg-[var(--primary)] text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>

            {activePackage && (
              <div className="mt-6">
                <div className="flex items-baseline justify-between">
                  <span className="text-[16px] font-bold">
                    {activePackage.name} Package
                  </span>
                  <span className="font-serif-editorial text-[32px] italic text-[var(--primary)]">
                    ${activePackage.price}
                  </span>
                </div>

                <p className="mt-3 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                  {activePackage.description}
                </p>

                <div className="mt-5 flex items-center gap-5 text-[13px] font-medium">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-[var(--primary)]" />
                    {activePackage.deliveryDays} Days Delivery
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <RefreshCw className="h-4 w-4 text-[var(--primary)]" />
                    {activePackage.revisions} Revisions
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5 border-t border-[var(--border-color)] pt-5">
                  {activePackage.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2.5 text-[13.5px]"
                    >
                      <Check className="h-4 w-4 text-[var(--primary)]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() =>
                    router.push(
                      `/checkout?serviceId=${service.id}&tier=${selectedTier}&title=${encodeURIComponent(
                        service.title
                      )}&price=${activePackage.price}&creator=${encodeURIComponent(
                        service.freelancer.name
                      )}`
                    )
                  }
                  className="group mt-7 flex w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--btn-bg)] py-3.5 text-[14px] font-semibold text-[var(--btn-text)] shadow-[3px_3px_0px_var(--ink-color)] transition-colors hover:bg-[var(--btn-hover)]"
                >
                  <span>Continue to Checkout (${activePackage.price})</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
