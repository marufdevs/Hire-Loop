import { cache } from "react"

import type { JobRecord } from "@/lib/types/job"

const base_Url = process.env.NEXT_PUBLIC_URL

type RawJob = {
  _id?: string
  id?: string
  title?: unknown
  company?: unknown
  category?: unknown
  jobType?: unknown
  isRemote?: unknown
  location?: unknown
  deadline?: unknown
  minSalary?: unknown
  maxSalary?: unknown
  salaryPeriod?: unknown
  responsibilities?: unknown
  qualifications?: unknown
  createdAt?: unknown
}

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "")

/**
 * Documents created before `createdAt` was stored can still be dated: the
 * first 4 bytes of a MongoDB ObjectId are the creation timestamp in seconds.
 */
function createdAtFromId(id: string): string | null {
  const seconds = Number.parseInt(id.slice(0, 8), 16)

  return Number.isFinite(seconds)
    ? new Date(seconds * 1000).toISOString()
    : null
}

function toJobRecord(raw: RawJob): JobRecord {
  const id = text(raw._id) || text(raw.id)

  return {
    id,
    title: text(raw.title) || "Untitled role",
    company: text(raw.company) || "Unknown company",
    category: text(raw.category) || "Uncategorized",
    jobType: text(raw.jobType) || "full-time",
    isRemote: raw.isRemote === "on" || raw.isRemote === true,
    location: text(raw.location),
    deadline: text(raw.deadline),
    minSalary: text(raw.minSalary),
    maxSalary: text(raw.maxSalary),
    salaryPeriod: text(raw.salaryPeriod),
    responsibilities: text(raw.responsibilities),
    qualifications: text(raw.qualifications),
    createdAt: text(raw.createdAt) || (id ? createdAtFromId(id) : null),
  }
}

export async function getJobs(): Promise<JobRecord[]> {
  const res = await fetch(`${base_Url}/jobs`, { cache: "no-store" })

  if (!res.ok) {
    throw new Error(`Failed to load jobs (${res.status})`)
  }

  const data = (await res.json()) as RawJob[]

  return data.map(toJobRecord)
}

/**
 * The endpoint may return the document directly or wrapped in
 * `{ job: … }` / `{ data: … }`. Accept all three shapes.
 */
function unwrapJob(data: unknown): RawJob | null {
  if (!data || typeof data !== "object") {
    return null
  }

  if ("_id" in data || "id" in data) {
    return data as RawJob
  }

  const envelope = data as { job?: unknown; data?: unknown }

  if (envelope.job && typeof envelope.job === "object") {
    return envelope.job as RawJob
  }

  if (envelope.data && typeof envelope.data === "object") {
    return envelope.data as RawJob
  }

  return null
}

/**
 * Loads a single job. Returns `null` for 404 so the route can render the
 * `not-found` boundary instead of crashing.
 */
export const getJob = cache(async (id: string): Promise<JobRecord | null> => {
  const res = await fetch(`${base_Url}/jobs/${encodeURIComponent(id)}`, {
    cache: "no-store",
  })

  if (res.status === 404) {
    return null
  }

  if (!res.ok) {
    throw new Error(`Failed to load job (${res.status})`)
  }

  const body = await res.text()

  // The service answers an unknown id with an empty body rather than a 404.
  if (!body.trim()) {
    return null
  }

  const raw = unwrapJob(JSON.parse(body))

  return raw ? toJobRecord(raw) : null
})
