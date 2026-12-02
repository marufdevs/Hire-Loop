import type { LucideIcon } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  Building2,
  CalendarDays,
  Clock,
  MapPin,
  Wallet,
} from "lucide-react"

import { StatusBadge, TypeBadge } from "@/app/components/recruiter/job-badges"
import { Button } from "@/components/ui/button"
import {
  formatCompensation,
  formatDeadline,
  locationLabel,
  timeAgo,
} from "@/lib/format/job"
import { getJob } from "@/lib/server/jobs"
import type { JobRecord } from "@/lib/types/job"

export const dynamic = "force-dynamic"

type JobPostPageProps = {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: JobPostPageProps) {
  const { id } = await params
  const job = await getJob(id).catch(() => null)

  return {
    title: job ? `${job.title} · ${job.company}` : "Job post not found",
  }
}

function backButton() {
  return (
    <Button
      variant="ghost"
      className="-ml-2 w-fit text-[#a0a0ab] hover:bg-[#232327] hover:text-white"
      render={<Link href="/dashboard/recruiter/jobs" />}
      nativeButton={false}
    >
      <ArrowLeft aria-hidden className="size-4" />
      Back to job posts
    </Button>
  )
}

export default async function JobPostPage({ params }: JobPostPageProps) {
  const { id } = await params

  let job: JobRecord | null = null
  let error: string | null = null

  try {
    job = await getJob(id)
  } catch (cause) {
    error =
      cause instanceof Error ? cause.message : "Unexpected error while loading."
  }

  if (error) {
    return (
      <div className="mx-auto w-full max-w-300 min-w-0 px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        {backButton()}

        <div
          role="alert"
          className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200"
        >
          Couldn&apos;t load this job post. {error}
        </div>
      </div>
    )
  }

  if (!job) {
    notFound()
  }

  return (
    <div className="mx-auto w-full max-w-300 min-w-0 px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
      {backButton()}

      <header className="mt-4 rounded-2xl border border-[#232327] bg-[#151516] p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-2xl font-medium tracking-[-0.8px] text-white sm:text-[32px] sm:leading-10.5">
              {job.title}
            </h1>
            <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#a0a0ab]">
              <span className="inline-flex items-center gap-1.5">
                <Building2 aria-hidden className="size-4 shrink-0" />
                {job.company}
              </span>
              <span aria-hidden className="text-[#5a5a60]">
                ·
              </span>
              <span>{job.category}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge job={job} />
            <TypeBadge job={job} />
            <span className="rounded-full border border-[#232327] bg-[#1e1e21] px-2.5 py-1 text-xs text-[#c3c0ff]">
              {job.isRemote ? "Remote allowed" : "On-site"}
            </span>
          </div>
        </div>

        <dl className="mt-6 grid gap-4 border-t border-[#232327] pt-5 sm:grid-cols-2 lg:grid-cols-4">
          <Fact
            icon={Wallet}
            label="Compensation"
            value={formatCompensation(job)}
          />
          <Fact
            icon={CalendarDays}
            label="Deadline"
            value={formatDeadline(job.deadline)}
          />
          <Fact icon={MapPin} label="Location" value={locationLabel(job)} />
          <Fact
            icon={Clock}
            label="Published"
            value={timeAgo(job.createdAt) || "—"}
          />
        </dl>
      </header>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <Section title="Key responsibilities">{job.responsibilities}</Section>
        <Section title="Qualifications &amp; requirements">
          {job.qualifications}
        </Section>
      </div>

      <footer className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#232327] bg-[#151516] px-5 py-4">
        <p className="text-xs text-[#a0a0ab]">
          Job ID:{" "}
          <span className="font-mono text-[#f4f4f5]">{job.id || "—"}</span>
        </p>
        <Button
          variant="outline"
          className="border-[#232327] bg-transparent text-[#f4f4f5] hover:bg-[#232327]"
          render={<Link href="/dashboard/recruiter/jobs" />}
          nativeButton={false}
        >
          Back to all jobs
        </Button>
      </footer>
    </div>
  )
}

function Fact({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon
  label: string
  value: string
}) {
  return (
    <div>
      <dt className="flex items-center gap-1.5 text-xs text-[#a0a0ab]">
        <Icon aria-hidden className="size-3.5 shrink-0" />
        {label}
      </dt>
      <dd className="mt-1 text-sm text-[#f4f4f5]">{value}</dd>
    </div>
  )
}

function Section({ title, children }: { title: string; children: string }) {
  return (
    <section className="rounded-2xl border border-[#232327] bg-[#151516] p-5 sm:p-6">
      <h2 className="text-xs tracking-[0.08em] text-[#a0a0ab] uppercase">
        {title}
      </h2>
      <p className="mt-3 text-sm leading-6 whitespace-pre-line text-[#d4d4d8]">
        {children || "Not provided."}
      </p>
    </section>
  )
}
