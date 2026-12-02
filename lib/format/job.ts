import type { JobRecord } from "@/lib/types/job"

const SALARY_SUFFIX: Record<string, string> = {
  "per hour": "/ hr",
  "per month": "/ mo",
  "per year": "/ yr",
}

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
})

export function formatJobType(value: string) {
  return value
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join("-")
}

export function compactNumber(value: string) {
  if (!value) {
    return ""
  }

  const amount = Number(value)

  if (!Number.isFinite(amount)) {
    return value
  }

  if (amount >= 1000) {
    const thousands = (amount / 1000).toLocaleString("en-US", {
      maximumFractionDigits: 1,
    })

    return `${thousands}k`
  }

  return amount.toLocaleString("en-US")
}

export function formatCompensation(job: JobRecord) {
  const min = compactNumber(job.minSalary)
  const max = compactNumber(job.maxSalary)
  const suffix = SALARY_SUFFIX[job.salaryPeriod] ?? ""

  if (min && max) {
    return `${min} – ${max} ${suffix}`.trim()
  }

  if (min || max) {
    return `${min || max} ${suffix}`.trim()
  }

  return "Not specified"
}

export function locationLabel(job: JobRecord) {
  if (!job.location) {
    return job.isRemote ? "Remote" : "Not specified"
  }

  if (!job.isRemote) {
    return job.location
  }

  // Some listings already store the arrangement in the location, e.g.
  // "Remote - Worldwide" — don't repeat the prefix.
  return /^remote\b/i.test(job.location)
    ? job.location
    : `Remote (${job.location})`
}

export function formatDeadline(value: string) {
  if (!value) {
    return "No deadline"
  }

  const date = new Date(`${value}T00:00:00`)

  return Number.isNaN(date.getTime()) ? value : dateFormatter.format(date)
}

export function isExpired(job: JobRecord) {
  if (!job.deadline) {
    return false
  }

  const deadline = new Date(`${job.deadline}T23:59:59`)

  return !Number.isNaN(deadline.getTime()) && deadline.getTime() < Date.now()
}

/**
 * Human readable age of a date, e.g. "today", "3d ago", "2mo ago".
 * Returns an empty string when the value is missing or invalid.
 */
export function timeAgo(value: string | null) {
  if (!value) {
    return ""
  }

  const posted = new Date(value).getTime()

  if (Number.isNaN(posted)) {
    return ""
  }

  const days = Math.max(0, Math.floor((Date.now() - posted) / 86_400_000))

  if (days === 0) return "today"
  if (days === 1) return "1d ago"
  if (days < 7) return `${days}d ago`
  if (days < 30) return `${Math.floor(days / 7)}w ago`

  return `${Math.floor(days / 30)}mo ago`
}

export function formatPostedAt(value: string | null) {
  const label = timeAgo(value)

  return label ? `Posted ${label}` : ""
}
