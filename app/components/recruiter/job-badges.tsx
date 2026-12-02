import { cn } from "cn"

import { formatJobType, isExpired } from "@/lib/format/job"
import type { JobRecord } from "@/lib/types/job"

export function TypeBadge({ job }: { job: JobRecord }) {
  return (
    <span className="inline-flex rounded-lg border border-[#232327] bg-[#1e1e21] px-2.5 py-1 text-xs font-medium whitespace-nowrap text-[#f4f4f5]">
      {formatJobType(job.jobType)}
    </span>
  )
}

export function StatusBadge({ job }: { job: JobRecord }) {
  const expired = isExpired(job)

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
        expired
          ? "border-red-500/25 bg-red-500/10 text-red-300"
          : "border-emerald-500/25 bg-emerald-500/10 text-emerald-300"
      )}
    >
      <span
        aria-hidden
        className={cn(
          "size-1.5 rounded-full",
          expired ? "bg-red-400" : "bg-emerald-400"
        )}
      />
      {expired ? "Expired" : "Active"}
    </span>
  )
}
