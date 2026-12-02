import Link from "next/link"
import { BriefcaseBusiness } from "lucide-react"

import { Button } from "@/components/ui/button"

const JobPostNotFound = () => {
  return (
    <div className="mx-auto w-full max-w-300 min-w-0 px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
      <div className="mt-6 rounded-2xl border border-dashed border-[#232327] bg-[#151516] px-6 py-16 text-center">
        <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-[#232327] text-[#c3c0ff]">
          <BriefcaseBusiness aria-hidden className="size-6" />
        </span>
        <h1 className="mt-4 text-base font-medium text-white">
          Job post not found
        </h1>
        <p className="mx-auto mt-1 max-w-sm text-sm text-[#a0a0ab]">
          This job post may have been deleted, or the link is incorrect.
        </p>
        <Button
          render={<Link href="/dashboard/recruiter/jobs" />}
          nativeButton={false}
          className="mt-5 h-10 rounded-xl bg-[#5c53fe] px-5 text-sm font-medium text-white hover:bg-[#4b43e0]"
        >
          Back to job posts
        </Button>
      </div>
    </div>
  )
}

export default JobPostNotFound
