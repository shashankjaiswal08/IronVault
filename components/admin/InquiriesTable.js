"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  CheckCircle2,
  Eye,
  Mail,
  Search,
  Trash2,
  X,
  LoaderCircle,
} from "lucide-react";

export default function InquiriesTable({ initialInquiries }) {
  const [inquiries, setInquiries] = useState(initialInquiries);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [feedback, setFeedback] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return inquiries.filter((item) => {
      const matchesStatus =
        statusFilter === "all" || item.status === statusFilter;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [inquiries, search, statusFilter]);

  const handleStatusChange = async (id, nextStatus) => {
    setBusyId(id);
    setFeedback("");
    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Update failed");
      }
      setInquiries((prev) =>
        prev.map((item) =>
          item._id === id ? { ...item, status: nextStatus } : item,
        ),
      );
      if (selectedInquiry?._id === id) {
        setSelectedInquiry((prev) =>
          prev ? { ...prev, status: nextStatus } : null,
        );
      }
      setFeedback(`Inquiry status updated to "${nextStatus}".`);
    } catch (err) {
      setFeedback(err.message || "Could not update status.");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this inquiry?")) {
      return;
    }
    setBusyId(id);
    setFeedback("");
    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Delete failed");
      }
      setInquiries((prev) => prev.filter((item) => item._id !== id));
      if (selectedInquiry?._id === id) {
        setSelectedInquiry(null);
      }
      setFeedback("Inquiry deleted.");
    } catch (err) {
      setFeedback(err.message || "Could not delete inquiry.");
    } finally {
      setBusyId(null);
    }
  };

  const statusBadge = (status) => {
    if (status === "new") {
      return "border-accent/40 bg-accent/15 text-accent";
    }
    if (status === "contacted") {
      return "border-sky-400/40 bg-sky-400/15 text-sky-300";
    }
    return "border-white/20 bg-white/10 text-white/70";
  };

  const emailBadge = (emailStatus) => {
    if (emailStatus === "sent") {
      return "text-accent";
    }
    if (emailStatus === "failed") {
      return "text-red-400";
    }
    return "text-amber-300";
  };

  return (
    <div className="space-y-6 font-bio-rhyme">
      {/* Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search
            size={16}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, or message..."
            className="w-full rounded-xl border border-white/15 bg-zinc-900/60 py-3 pl-11 pr-4 text-sm text-white placeholder:text-white/35 outline-none focus:border-accent"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {["all", "new", "contacted", "closed"].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                statusFilter === tab
                  ? "bg-accent text-black"
                  : "border border-white/15 bg-zinc-900/50 text-white/70 hover:border-accent/40 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Feedback Toast */}
      <AnimatePresence>
        {feedback && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="flex items-center justify-between rounded-xl border border-accent/30 bg-accent/10 px-4 py-2.5 text-xs text-accent"
          >
            <span className="flex items-center gap-2">
              <CheckCircle2 size={14} />
              {feedback}
            </span>
            <button
              type="button"
              onClick={() => setFeedback("")}
              className="text-accent/70 hover:text-accent cursor-pointer"
            >
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-accent/20 bg-zinc-900/50">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-black/40 text-[11px] uppercase tracking-[0.18em] text-white/55">
                <th className="py-4 px-5">Lead</th>
                <th className="py-4 px-5">Message</th>
                <th className="py-4 px-5">Status</th>
                <th className="py-4 px-5">Auto-Reply</th>
                <th className="py-4 px-5">Date</th>
                <th className="py-4 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-sm">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="py-12 text-center text-white/50 text-sm"
                  >
                    No inquiries match your current filter.
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr
                    key={item._id}
                    className="hover:bg-white/5 transition-colors"
                  >
                    <td className="py-4 px-5 align-top">
                      <p className="font-bold text-white">{item.name}</p>
                      <p className="text-xs text-white/50 mt-0.5">
                        {item.email}
                      </p>
                    </td>
                    <td className="py-4 px-5 align-top max-w-xs">
                      <p className="text-xs text-white/75 line-clamp-2">
                        {item.message}
                      </p>
                    </td>
                    <td className="py-4 px-5 align-top">
                      <select
                        value={item.status}
                        disabled={busyId === item._id}
                        onChange={(e) =>
                          handleStatusChange(item._id, e.target.value)
                        }
                        aria-label={`Change status for ${item.name}`}
                        className={`rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wider outline-none cursor-pointer bg-zinc-950 ${statusBadge(
                          item.status,
                        )}`}
                      >
                        <option value="new" className="bg-zinc-950 text-white">
                          new
                        </option>
                        <option
                          value="contacted"
                          className="bg-zinc-950 text-white"
                        >
                          contacted
                        </option>
                        <option
                          value="closed"
                          className="bg-zinc-950 text-white"
                        >
                          closed
                        </option>
                      </select>
                    </td>
                    <td className="py-4 px-5 align-top">
                      <span
                        className={`text-xs font-semibold uppercase tracking-wider ${emailBadge(
                          item.emailStatus,
                        )}`}
                      >
                        {item.emailStatus}
                      </span>
                    </td>
                    <td className="py-4 px-5 align-top text-xs text-white/50 whitespace-nowrap">
                      {item.createdAt
                        ? new Date(item.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                            timeZone: "UTC",
                          })
                        : "—"}
                    </td>
                    <td className="py-4 px-5 align-top">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedInquiry(item)}
                          title="View full message"
                          className="rounded-lg border border-white/15 p-2 text-white/70 hover:border-accent hover:text-accent transition-colors cursor-pointer"
                        >
                          <Eye size={15} />
                        </button>
                        <a
                          href={`mailto:${item.email}?subject=${encodeURIComponent(
                            "Re: Your IronVault Inquiry",
                          )}`}
                          title="Reply via email"
                          className="rounded-lg border border-white/15 p-2 text-white/70 hover:border-accent hover:text-accent transition-colors"
                        >
                          <Mail size={15} />
                        </a>
                        <button
                          type="button"
                          disabled={busyId === item._id}
                          onClick={() => handleDelete(item._id)}
                          title="Delete inquiry"
                          className="rounded-lg border border-red-400/20 p-2 text-red-400/80 hover:border-red-400 hover:bg-red-500/10 transition-colors cursor-pointer disabled:opacity-50"
                        >
                          {busyId === item._id ? (
                            <LoaderCircle size={15} className="animate-spin" />
                          ) : (
                            <Trash2 size={15} />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Modal */}
      <AnimatePresence>
        {selectedInquiry && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedInquiry(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              className="relative z-10 w-full max-w-lg rounded-2xl border border-accent/30 bg-zinc-900 p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-xl font-bold text-white">
                    {selectedInquiry.name}
                  </h3>
                  <p className="text-xs text-accent mt-0.5">
                    {selectedInquiry.email}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedInquiry(null)}
                  className="rounded-lg p-1.5 text-white/60 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-white/45 mb-1.5">
                    Message
                  </p>
                  <p className="rounded-xl border border-white/10 bg-black/40 p-4 text-sm leading-relaxed text-white/85 whitespace-pre-wrap">
                    {selectedInquiry.message}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex items-center gap-2">
                    {["new", "contacted", "closed"].map((st) => (
                      <button
                        key={st}
                        type="button"
                        disabled={busyId === selectedInquiry._id}
                        onClick={() =>
                          handleStatusChange(selectedInquiry._id, st)
                        }
                        className={`rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                          selectedInquiry.status === st
                            ? "bg-accent text-black"
                            : "border border-white/15 text-white/70 hover:border-accent/40"
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>

                  <a
                    href={`mailto:${selectedInquiry.email}?subject=${encodeURIComponent(
                      "Re: Your IronVault Inquiry",
                    )}`}
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-xs font-bold uppercase tracking-wider text-black hover:bg-white transition-colors"
                  >
                    <Mail size={14} />
                    Reply via Email
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
