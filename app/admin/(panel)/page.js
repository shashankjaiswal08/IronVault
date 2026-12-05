import Link from "next/link";
import { Suspense } from "react";
import connectDB from "@/lib/db";
import Inquiry from "@/models/Inquiry";
import User from "@/models/User";
import DashboardCharts from "@/components/admin/DashboardCharts";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  MailCheck,
  MessageSquareText,
  Users,
} from "lucide-react";


await connectDB();
const [inquiries, totalUsers] = await Promise.all([
    Inquiry.find({}).sort({ createdAt: -1 }).lean(),
    User.countDocuments({}),
  ]);

const today = new Date();

async function DashboardContent() {
  const total = inquiries.length;
  const newCount = inquiries.filter((i) => i.status === "new").length;
  const contactedCount = inquiries.filter((i) => i.status === "contacted").length;
  const closedCount = inquiries.filter((i) => i.status === "closed").length;
  const sentEmails = inquiries.filter((i) => i.emailStatus === "sent").length;
  const emailRate = total > 0 ? Math.round((sentEmails / total) * 100) : 0;

  // Build 14-day daily series
  today.setUTCHours(0, 0, 0, 0);
  const dailyMap = new Map();
  const dailySeries = [];

  for (let i = 13; i >= 0; i--) {
    const d = new Date(today);
    d.setUTCDate(today.getUTCDate() - i);
    const key = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    });
    const entry = { date: key, label, count: 0 };
    dailyMap.set(key, entry);
    dailySeries.push(entry);
  }

  for (const inq of inquiries) {
    if (!inq.createdAt) continue;
    const key = new Date(inq.createdAt).toISOString().slice(0, 10);
    const bucket = dailyMap.get(key);
    if (bucket) {
      bucket.count += 1;
    }
  }

  const statusBreakdown = [
    { key: "new", label: "New", count: newCount, color: "#a7e400" },
    { key: "contacted", label: "Contacted", count: contactedCount, color: "#38bdf8" },
    { key: "closed", label: "Closed", count: closedCount, color: "#a1a1aa" },
  ];

  const recentInquiries = inquiries.slice(0, 5).map((item) => ({
    _id: String(item._id),
    name: item.name,
    email: item.email,
    message: item.message,
    status: item.status,
    createdAt: item.createdAt ? new Date(item.createdAt).toISOString() : "",
  }));

  const stats = [
    {
      label: "Total Inquiries",
      value: total,
      icon: MessageSquareText,
      accent: true,
    },
    {
      label: "New Leads",
      value: newCount,
      icon: Clock,
    },
    {
      label: "Contacted",
      value: contactedCount,
      icon: CheckCircle2,
    },
    {
      label: "Email Delivery",
      value: `${emailRate}%`,
      icon: MailCheck,
    },
    {
      label: "Synced Users",
      value: totalUsers,
      icon: Users,
    },
  ];

  return (
    <div className="space-y-8 font-bio-rhyme">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-accent/20 pb-6">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-accent font-semibold">
            Overview
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-white">
            Admin Dashboard
          </h1>
        </div>

        <Link
          href="/admin/inquiries"
          className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black hover:bg-white transition-colors"
        >
          Manage Inquiries
          <ArrowUpRight size={15} />
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className={`rounded-2xl border p-5 transition-colors ${
                stat.accent
                  ? "border-accent/40 bg-accent/10"
                  : "border-white/10 bg-zinc-900/50"
              }`}
            >
              <div className="flex items-center justify-between text-white/60">
                <span className="text-xs uppercase tracking-wider font-semibold">
                  {stat.label}
                </span>
                <Icon
                  size={18}
                  className={stat.accent ? "text-accent" : "text-white/40"}
                />
              </div>
              <p className="mt-3 text-3xl font-extrabold text-white">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Interactive Charts (CSR) */}
      <DashboardCharts
        dailySeries={dailySeries}
        statusBreakdown={statusBreakdown}
      />

      {/* Recent Inquiries (SSR) */}
      <div className="rounded-2xl border border-accent/20 bg-zinc-900/50 p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-lg font-bold text-white">Recent Inquiries</h2>
            <p className="text-xs text-white/50">
              Latest submissions from the contact form
            </p>
          </div>
          <Link
            href="/admin/inquiries"
            className="text-xs font-semibold text-accent hover:underline underline-offset-4 inline-flex items-center gap-1"
          >
            View all <ArrowUpRight size={14} />
          </Link>
        </div>

        {recentInquiries.length === 0 ? (
          <p className="py-8 text-center text-sm text-white/50">
            No inquiries yet.
          </p>
        ) : (
          <div className="divide-y divide-white/10">
            {recentInquiries.map((inq) => (
              <div
                key={inq._id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5">
                    <p className="font-bold text-sm text-white truncate">
                      {inq.name}
                    </p>
                    <span className="text-xs text-white/45 truncate">
                      {inq.email}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-white/60 line-clamp-1">
                    {inq.message}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider border ${
                      inq.status === "new"
                        ? "border-accent/40 bg-accent/15 text-accent"
                        : inq.status === "contacted"
                          ? "border-sky-400/40 bg-sky-400/15 text-sky-300"
                          : "border-white/20 bg-white/10 text-white/70"
                    }`}
                  >
                    {inq.status}
                  </span>
                  <span className="text-xs text-white/40">
                    {inq.createdAt
                      ? new Date(inq.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })
                      : "—"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center text-accent font-bio-rhyme text-sm uppercase tracking-widest">
          Loading Dashboard...
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}
