"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { useAuth } from "@/context/AuthContext";

export default function SettingsPage() {
  const { user, switchMode } = useAuth();
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [proposalAlerts, setProposalAlerts] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-[740px]">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
          Preferences
        </p>
        <h1 className="mt-2 text-[30px] font-bold tracking-[-0.03em] sm:text-[38px]">
          Account{" "}
          <span className="font-serif-editorial font-normal italic text-[var(--primary)]">
            Settings
          </span>
        </h1>

        <form
          onSubmit={handleSave}
          className="mt-8 space-y-6 rounded-3xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-6 shadow-[5px_5px_0px_var(--ink-color)] sm:p-8"
        >
          <div>
            <p className="text-[14px] font-bold">Default Workspace Mode</p>
            <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
              One LensCraft account supports both hiring and offering creative
              services.
            </p>
            <div className="mt-3 flex gap-3">
              {["CLIENT", "FREELANCER"].map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => switchMode(mode)}
                  className={`rounded-full border-[1.5px] px-5 py-2 text-[13px] font-semibold ${
                    user?.activeMode === mode
                      ? "border-[var(--ink-color)] bg-[var(--primary)] text-white"
                      : "border-[var(--border-color)] bg-[var(--bg-primary)]"
                  }`}
                >
                  {mode === "CLIENT" ? "Client Mode" : "Freelancer Mode"}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 border-t border-[var(--border-color)] pt-6">
            <p className="text-[14px] font-bold">Notification Preferences</p>
            <label className="flex items-center justify-between rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-4">
              <span className="text-[13.5px] font-medium">
                Email updates for deliverables &amp; approvals
              </span>
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
                className="h-4 w-4 accent-[#63c330]"
              />
            </label>
            <label className="flex items-center justify-between rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-4">
              <span className="text-[13.5px] font-medium">
                Instant alerts for new proposals &amp; messages
              </span>
              <input
                type="checkbox"
                checked={proposalAlerts}
                onChange={(e) => setProposalAlerts(e.target.checked)}
                className="h-4 w-4 accent-[#63c330]"
              />
            </label>
          </div>

          <div className="flex items-center gap-4 pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--btn-bg)] px-6 py-3 text-[13.5px] font-semibold text-[var(--btn-text)] shadow-[3px_3px_0px_var(--ink-color)]"
            >
              <span>Save Preferences</span>
            </button>
            {saved && (
              <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--primary)]">
                <Check className="h-4 w-4" />
                Saved
              </span>
            )}
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
