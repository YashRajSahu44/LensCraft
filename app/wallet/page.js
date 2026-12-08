"use client";

import { useState } from "react";
import { Wallet, ArrowDownToLine, Clock, CheckCircle2 } from "lucide-react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { mockWalletData } from "@/utils/mockData";

export default function WalletPage() {
  const [available, setAvailable] = useState(mockWalletData.availableBalance);
  const [transactions, setTransactions] = useState(mockWalletData.transactions);
  const [withdrawnMsg, setWithdrawnMsg] = useState("");

  const handleWithdraw = () => {
    if (available <= 0) return;
    const amount = available;
    setAvailable(0);
    setTransactions((prev) => [
      {
        id: `TXN-${Math.floor(910 + Math.random() * 80)}`,
        title: "Payout to Bank Account •••• 4821",
        type: "WITHDRAWAL",
        gross: amount,
        commission: 0,
        net: -amount,
        date: "Just now",
        status: "COMPLETED",
      },
      ...prev,
    ]);
    setWithdrawnMsg(`Initiated payout of $${amount.toLocaleString()} to your bank account.`);
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
            Settlements &amp; Payouts
          </p>
          <h1 className="mt-2 text-[30px] font-bold tracking-[-0.03em] sm:text-[38px]">
            My{" "}
            <span className="font-serif-editorial font-normal italic text-[var(--primary)]">
              Wallet
            </span>
          </h1>
        </div>

        <button
          type="button"
          onClick={handleWithdraw}
          disabled={available <= 0}
          className="inline-flex w-fit items-center gap-2 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--btn-bg)] px-5 py-2.5 text-[13px] font-semibold text-[var(--btn-text)] shadow-[3px_3px_0px_var(--ink-color)] disabled:opacity-50"
        >
          <ArrowDownToLine className="h-4 w-4" />
          <span>Withdraw Available (${available.toLocaleString()})</span>
        </button>
      </div>

      {withdrawnMsg && (
        <p className="mt-4 rounded-2xl border border-[var(--primary)] bg-[var(--primary-soft)] px-4 py-3 text-[13.5px] font-medium text-[var(--primary)]">
          {withdrawnMsg}
        </p>
      )}

      {/* Balance Cards */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-5 shadow-[4px_4px_0px_var(--ink-color)]">
          <div className="flex items-center justify-between text-[12.5px] text-[var(--text-muted)]">
            <span>Total Earnings</span>
            <Wallet className="h-4 w-4 text-[var(--primary)]" />
          </div>
          <p className="mt-3 font-serif-editorial text-[34px] italic leading-none">
            ${mockWalletData.totalEarnings.toLocaleString()}
          </p>
          <p className="mt-2 text-[12px] text-[var(--text-secondary)]">
            Lifetime settled volume
          </p>
        </div>

        <div className="rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--primary-soft)] p-5 shadow-[4px_4px_0px_var(--ink-color)]">
          <div className="flex items-center justify-between text-[12.5px] font-semibold text-[var(--primary)]">
            <span>Available Balance</span>
            <CheckCircle2 className="h-4 w-4" />
          </div>
          <p className="mt-3 font-serif-editorial text-[34px] italic leading-none text-[var(--primary)]">
            ${available.toLocaleString()}
          </p>
          <p className="mt-2 text-[12px] text-[var(--text-secondary)]">
            Ready for instant payout
          </p>
        </div>

        <div className="rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-5 shadow-[4px_4px_0px_var(--ink-color)]">
          <div className="flex items-center justify-between text-[12.5px] text-[var(--text-muted)]">
            <span>Pending Escrow</span>
            <Clock className="h-4 w-4 text-[var(--primary)]" />
          </div>
          <p className="mt-3 font-serif-editorial text-[34px] italic leading-none">
            ${mockWalletData.pendingPayments.toLocaleString()}
          </p>
          <p className="mt-2 text-[12px] text-[var(--text-secondary)]">
            {mockWalletData.commissionRate}% platform commission on settlement
          </p>
        </div>
      </div>

      {/* Transactions & Settlement History */}
      <div className="mt-10 rounded-3xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-6 shadow-[4px_4px_0px_var(--ink-color)]">
        <h2 className="text-[18px] font-bold">
          Transactions &amp; Settlement History
        </h2>

        <div className="mt-4 divide-y divide-[var(--border-color)]">
          {transactions.map((txn) => (
            <div
              key={txn.id}
              className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11.5px] text-[var(--text-muted)]">
                    {txn.id}
                  </span>
                  <span className="rounded-full bg-[var(--primary-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--primary)]">
                    {txn.type}
                  </span>
                </div>
                <p className="mt-1 text-[14.5px] font-semibold">{txn.title}</p>
                <p className="text-[12px] text-[var(--text-muted)]">
                  {txn.date}
                  {txn.commission > 0 &&
                    ` • Gross $${txn.gross} • Commission -$${txn.commission}`}
                </p>
              </div>

              <div className="text-left sm:text-right">
                <p
                  className={`font-serif-editorial text-[22px] italic ${
                    txn.net >= 0 ? "text-[var(--primary)]" : "text-[var(--text-primary)]"
                  }`}
                >
                  {txn.net >= 0
                    ? `+$${txn.net.toLocaleString()}`
                    : `-$${Math.abs(txn.net).toLocaleString()}`}
                </p>
                <p className="text-[11px] font-medium text-[var(--text-muted)]">
                  {txn.status.replace(/_/g, " ")}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
