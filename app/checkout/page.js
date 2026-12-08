"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  CreditCard,
  Landmark,
  Wallet,
  CheckCircle2,
  XCircle,
  RefreshCw,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { initiatePayment } from "@/services/orderApi";

function CheckoutContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const title =
    searchParams.get("title") || "Editorial & Lookbook Photography Session";
  const price = Number(searchParams.get("price") || 850);
  const creator = searchParams.get("creator") || "Maya Lin";
  const tier = searchParams.get("tier") || "Standard";
  const existingOrderId = searchParams.get("orderId") || "";

  const [paymentMethod, setPaymentMethod] = useState("card");
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState(null); // { success, orderId, status, transactionId }

  const platformFee = Math.round(price * 0.05);
  const total = price + platformFee;

  const runPayment = async (simulateFailure = false) => {
    setProcessing(true);
    setResult(null);
    try {
      const res = await initiatePayment({
        orderId: existingOrderId || undefined,
        amount: total,
        paymentMethod,
        simulateFailure,
      });
      setResult(res);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="mx-auto max-w-[920px]">
      <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
        Escrow Payment
      </p>
      <h1 className="mt-2 text-[30px] font-bold tracking-[-0.03em] sm:text-[38px]">
        Complete{" "}
        <span className="font-serif-editorial font-normal italic text-[var(--primary)]">
          Checkout
        </span>
      </h1>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Payment Method & States */}
        <div className="space-y-6 lg:col-span-7">
          {result?.success ? (
            <div className="rounded-3xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-8 text-center shadow-[5px_5px_0px_var(--ink-color)]">
              <CheckCircle2 className="mx-auto h-14 w-14 text-[var(--primary)]" />
              <h2 className="mt-4 text-[24px] font-bold">
                Payment Verified &amp; Order Activated!
              </h2>
              <p className="mt-2 text-[14px] text-[var(--text-secondary)]">
                Order <span className="font-mono font-semibold">{result.orderId}</span>{" "}
                is now <span className="font-semibold text-[var(--primary)]">ACTIVE</span>.
                Transaction ID: {result.transactionId}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => router.push(`/workspace/${result.orderId}`)}
                  className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--btn-bg)] px-6 py-3 text-[14px] font-semibold text-[var(--btn-text)] shadow-[3px_3px_0px_var(--ink-color)]"
                >
                  <span>Enter Order Workspace</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  href="/orders"
                  className="inline-flex items-center rounded-full border-[1.5px] border-[var(--ink-color)] px-5 py-3 text-[14px] font-semibold"
                >
                  View Orders
                </Link>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-6 shadow-[5px_5px_0px_var(--ink-color)] sm:p-8">
              {result && !result.success && (
                <div className="mb-6 flex items-start gap-3 rounded-2xl border-[1.5px] border-red-400 bg-red-50 p-4 text-red-800">
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0" />
                  <div className="flex-1">
                    <p className="text-[14px] font-bold">
                      Payment Failed (PAYMENT_FAILED)
                    </p>
                    <p className="mt-0.5 text-[12.5px]">
                      Order remains inactive until payment succeeds. Please retry
                      below.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => runPayment(false)}
                    className="inline-flex items-center gap-1 rounded-full bg-red-600 px-3.5 py-1.5 text-[12px] font-semibold text-white"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Retry
                  </button>
                </div>
              )}

              <h2 className="text-[18px] font-bold">Select Payment Method</h2>

              <div className="mt-4 space-y-3">
                {[
                  {
                    id: "card",
                    label: "Credit / Debit Card",
                    sub: "Visa, Mastercard, Amex • Instant verification",
                    icon: CreditCard,
                  },
                  {
                    id: "wallet",
                    label: "LensCraft Wallet Balance",
                    sub: "Available balance: $3,150.00",
                    icon: Wallet,
                  },
                  {
                    id: "bank",
                    label: "Bank Transfer / ACH",
                    sub: "Verified escrow settlement",
                    icon: Landmark,
                  },
                ].map((method) => {
                  const Icon = method.icon;
                  const active = paymentMethod === method.id;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethod(method.id)}
                      className={`flex w-full items-center gap-3.5 rounded-2xl border-[1.5px] p-4 text-left transition-all ${
                        active
                          ? "border-[var(--ink-color)] bg-[var(--primary-soft)] shadow-[3px_3px_0px_var(--ink-color)]"
                          : "border-[var(--border-color)] bg-[var(--bg-primary)] hover:border-[var(--ink-color)]"
                      }`}
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--ink-color)] bg-[var(--bg-card)] text-[var(--primary)]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-[14px] font-bold">{method.label}</p>
                        <p className="text-[12px] text-[var(--text-muted)]">
                          {method.sub}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  disabled={processing}
                  onClick={() => runPayment(false)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--btn-bg)] py-3.5 text-[14px] font-semibold text-[var(--btn-text)] shadow-[3px_3px_0px_var(--ink-color)] disabled:opacity-60"
                >
                  <span>
                    {processing
                      ? "Verifying Payment..."
                      : `Pay $${total.toLocaleString()} & Activate`}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  disabled={processing}
                  onClick={() => runPayment(true)}
                  className="rounded-full border-[1.5px] border-[var(--border-color)] px-4 py-3 text-[12.5px] font-medium text-[var(--text-secondary)] hover:border-red-400 hover:text-red-600"
                >
                  Test Failure
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-6 shadow-[5px_5px_0px_var(--ink-color)]">
            <h2 className="text-[17px] font-bold">Order Summary</h2>
            <p className="mt-3 text-[15px] font-semibold">{title}</p>
            <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
              Creator: {creator} • {tier} Tier
            </p>

            <div className="mt-5 space-y-2.5 border-t border-[var(--border-color)] pt-4 text-[13.5px]">
              <div className="flex justify-between">
                <span className="text-[var(--text-secondary)]">Subtotal</span>
                <span className="font-semibold">${price.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-secondary)]">
                  Escrow Protection (5%)
                </span>
                <span className="font-semibold">${platformFee}</span>
              </div>
              <div className="flex justify-between border-t border-[var(--border-color)] pt-3 text-[16px] font-bold">
                <span>Total</span>
                <span className="font-serif-editorial text-[24px] italic text-[var(--primary)]">
                  ${total.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 rounded-xl bg-[var(--primary-soft)] p-3 text-[12px] text-[var(--text-primary)]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--primary)]" />
              <span>
                Funds are held safely in escrow until you approve final
                deliverables.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <DashboardLayout>
      <Suspense
        fallback={
          <div className="h-[340px] animate-pulse rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]" />
        }
      >
        <CheckoutContent />
      </Suspense>
    </DashboardLayout>
  );
}
