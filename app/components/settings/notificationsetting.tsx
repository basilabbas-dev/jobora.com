"use client";

import { useState } from "react";
import { Bell, Mail, CalendarDays } from "lucide-react";

export default function NotificationSettings() {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [interviewReminders, setInterviewReminders] = useState(true);

  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="rounded-lg bg-violet-500/10 p-3 text-violet-500">
          <Bell size={20} />
        </div>

        <div>
          <h2 className="font-semibold text-[var(--foreground)]">
            Notifications
          </h2>
          <p className="text-sm text-[var(--muted)]">
            Manage your notification preferences.
          </p>
        </div>
      </div>

      {/* Email Notifications */}
      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Mail size={20} className="text-[var(--muted)]" />

          <div>
            <h3 className="text-sm font-medium text-[var(--foreground)]">
              Email Notifications
            </h3>
            <p className="mt-1 text-xs text-[var(--muted)]">
              Receive updates about your applications.
            </p>
          </div>
        </div>

        <input
          type="checkbox"
          checked={emailNotifications}
          onChange={(e) => setEmailNotifications(e.target.checked)}
          className="h-5 w-5 cursor-pointer accent-violet-600"
        />
      </div>

      <div className="my-5 border-t border-[var(--border)]" />

      {/* Interview Reminders */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <CalendarDays size={20} className="text-[var(--muted)]" />

          <div>
            <h3 className="text-sm font-medium text-[var(--foreground)]">
              Interview Reminders
            </h3>
            <p className="mt-1 text-xs text-[var(--muted)]">
              Get reminders about upcoming interviews.
            </p>
          </div>
        </div>

        <input
          type="checkbox"
          checked={interviewReminders}
          onChange={(e) => setInterviewReminders(e.target.checked)}
          className="h-5 w-5 cursor-pointer accent-violet-600"
        />
      </div>
    </section>
  );
}