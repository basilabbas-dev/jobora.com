
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, ShieldCheck } from "lucide-react";

export default function AccountSettings() {
  const [showConfirmation, setShowConfirmation] = useState(false);
  const router = useRouter();

  const handleLogout = () => {
    setShowConfirmation(false);
    router.push("/dashboard");
  };

  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="rounded-lg bg-violet-500/10 p-3 text-violet-500">
          <ShieldCheck size={20} />
        </div>

        <div>
          <h2 className="font-semibold text-[var(--foreground)]">
            Account
          </h2>
          <p className="text-sm text-[var(--muted)]">
            Manage your account settings.
          </p>
        </div>
      </div>

      {/* Logout */}
      <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-sm font-medium text-[var(--foreground)]">
            Logout
          </h3>
          <p className="mt-1 text-xs text-[var(--muted)]">
            Return to your dashboard.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowConfirmation(true)}
          className="flex items-center justify-center gap-2 rounded-lg border border-red-500/30 px-4 py-2 text-sm font-medium text-red-500 transition hover:bg-red-500/10"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>

      {/* Confirmation */}
      {showConfirmation && (
        <div className="mt-5 rounded-lg border border-[var(--border)] bg-[var(--surface-secondary)] p-4">
          <p className="text-sm text-[var(--foreground)]">
            Are you sure you want to logout?
          </p>

          <div className="mt-3 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowConfirmation(false)}
              className="rounded-lg border border-[var(--border)] px-4 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--surface)]"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600"
            >
              Confirm
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
