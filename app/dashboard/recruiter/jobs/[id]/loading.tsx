const facts = [0, 1, 2, 3]
const sections = [0, 1]

const JobPostLoading = () => {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className="mx-auto w-full max-w-300 min-w-0 animate-pulse px-4 py-6 sm:px-6 lg:px-8 lg:py-10"
    >
      <span className="sr-only">Loading job post…</span>

      <div className="h-7 w-40 rounded-lg bg-[#232327]" />

      <div className="mt-4 rounded-2xl border border-[#232327] bg-[#151516] p-5 sm:p-6">
        <div className="h-8 w-2/3 max-w-100 rounded bg-[#232327]" />
        <div className="mt-3 h-4 w-56 max-w-full rounded bg-[#232327]" />

        <div className="mt-6 grid gap-4 border-t border-[#232327] pt-5 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact} className="space-y-2">
              <div className="h-3 w-20 rounded bg-[#232327]" />
              <div className="h-4 w-28 rounded bg-[#232327]" />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {sections.map((section) => (
          <div
            key={section}
            className="rounded-2xl border border-[#232327] bg-[#151516] p-5 sm:p-6"
          >
            <div className="h-3 w-36 rounded bg-[#232327]" />
            <div className="mt-4 space-y-2">
              <div className="h-3.5 w-full rounded bg-[#232327]" />
              <div className="h-3.5 w-11/12 rounded bg-[#232327]" />
              <div className="h-3.5 w-3/4 rounded bg-[#232327]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default JobPostLoading
