"use client";

import { useRouter, useSearchParams } from "next/navigation";
import type { Source } from "@/lib/webinar-dashboard";

/** Source dropdown + custom From/To. Applies as soon as something changes (no Apply button). */
export function DashFilters({ source, from, to, custom }: { source: Source; from: string; to: string; custom: boolean }) {
  const router = useRouter();
  const sp = useSearchParams();

  function go(patch: Record<string, string | null>) {
    const q = new URLSearchParams(sp.toString());
    for (const [k, v] of Object.entries(patch)) {
      if (v) q.set(k, v);
      else q.delete(k);
    }
    router.push(`/admin?${q.toString()}`);
  }

  const box = "min-h-11 rounded-xl border border-[#e4dccd] bg-white px-3 text-[15px] text-navy focus:border-navy focus:outline-none";
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2">
      <select aria-label="Source" value={source} onChange={(e) => go({ src: e.target.value === "all" ? null : e.target.value })} className={`${box} pr-8`}>
        <option value="all">All sources</option>
        <option value="meta">Meta ads</option>
        <option value="other">Other (direct, shared link)</option>
      </select>
      <label className="flex items-center gap-2 text-[14px] text-muted">
        From
        <input
          type="date"
          value={custom ? from : ""}
          max={to}
          onChange={(e) => e.target.value && go({ from: e.target.value, to: custom ? to : e.target.value > to ? e.target.value : to, p: null })}
          className={box}
        />
      </label>
      <label className="flex items-center gap-2 text-[14px] text-muted">
        To
        <input
          type="date"
          value={custom ? to : ""}
          min={custom ? from : undefined}
          onChange={(e) => e.target.value && go({ to: e.target.value, from: custom ? from : e.target.value < from ? e.target.value : from, p: null })}
          className={box}
        />
      </label>
    </div>
  );
}
