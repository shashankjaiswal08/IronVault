"use client";

import { useState } from "react";
import { motion } from "motion/react";

export default function DashboardCharts({ dailySeries, statusBreakdown }) {
  const [hoveredDay, setHoveredDay] = useState(null);
  const [hoveredStatus, setHoveredStatus] = useState(null);

  const maxCount = Math.max(...dailySeries.map((d) => d.count), 1);
  const totalStatus = Math.max(
    statusBreakdown.reduce((acc, item) => acc + item.count, 0),
    1,
  );

  return (
    <div className="grid gap-6 lg:grid-cols-3 font-bio-rhyme">
      {/* Daily Inquiries Interactive Bar Chart */}
      <div className="lg:col-span-2 rounded-2xl border border-accent/20 bg-zinc-900/50 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
          <div>
            <h2 className="text-lg font-bold text-white">Inquiries Trend</h2>
            <p className="text-xs text-white/50">
              Daily incoming inquiries over the last 14 days
            </p>
          </div>
          {hoveredDay && (
            <div className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
              {hoveredDay.label}: {hoveredDay.count} {hoveredDay.count === 1 ? "inquiry" : "inquiries"}
            </div>
          )}
        </div>

        <div className="h-56 flex items-end gap-2 sm:gap-3 pt-6 pb-2 border-b border-white/10">
          {dailySeries.map((day, idx) => {
            const heightPct = Math.max((day.count / maxCount) * 100, day.count > 0 ? 12 : 4);
            const isHovered = hoveredDay?.date === day.date;

            return (
              <div
                key={day.date}
                onMouseEnter={() => setHoveredDay(day)}
                onMouseLeave={() => setHoveredDay(null)}
                className="group relative flex-1 h-full flex flex-col items-center justify-end cursor-pointer"
              >
                {/* Tooltip */}
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute -top-6 z-10 whitespace-nowrap rounded-md bg-accent px-2 py-0.5 text-[10px] font-bold text-black shadow-lg"
                  >
                    {day.count}
                  </motion.div>
                )}

                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${heightPct}%` }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.03,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`w-full max-w-7 rounded-t-md transition-colors duration-200 ${
                    day.count === 0
                      ? "bg-white/10 group-hover:bg-white/20"
                      : isHovered
                        ? "bg-white shadow-[0_0_20px_rgba(167,228,0,0.45)]"
                        : "bg-accent/85 group-hover:bg-accent"
                  }`}
                />
              </div>
            );
          })}
        </div>

        <div className="mt-3 flex justify-between text-[10px] text-white/40">
          <span>{dailySeries[0]?.label}</span>
          <span>{dailySeries[Math.floor(dailySeries.length / 2)]?.label}</span>
          <span>{dailySeries[dailySeries.length - 1]?.label}</span>
        </div>
      </div>

      {/* Status Distribution Interactive Breakdown */}
      <div className="rounded-2xl border border-accent/20 bg-zinc-900/50 p-6 flex flex-col justify-between">
        <div>
          <h2 className="text-lg font-bold text-white">Status Breakdown</h2>
          <p className="text-xs text-white/50">
            Pipeline distribution across all inquiries
          </p>
        </div>

        <div className="my-6 space-y-5">
          {statusBreakdown.map((item) => {
            const pct = Math.round((item.count / totalStatus) * 100);
            const isHovered = hoveredStatus === item.key;

            return (
              <div
                key={item.key}
                onMouseEnter={() => setHoveredStatus(item.key)}
                onMouseLeave={() => setHoveredStatus(null)}
                className="space-y-2 cursor-default"
              >
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="flex items-center gap-2 text-white/85 uppercase tracking-wider">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    {item.label}
                  </span>
                  <span className="text-white/60">
                    {item.count} ({pct}%)
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.65, ease: "easeOut" }}
                    className="h-full rounded-full transition-opacity"
                    style={{
                      backgroundColor: item.color,
                      opacity: hoveredStatus && !isHovered ? 0.45 : 1,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="rounded-xl border border-white/10 bg-black/40 p-3.5 text-xs text-white/60">
          <span className="text-accent font-bold">Tip:</span> Use the{" "}
          <span className="text-white font-semibold">Inquiries</span> tab to
          update status or reply directly to leads.
        </div>
      </div>
    </div>
  );
}
