const roadmapSteps = [
  {
    title: 'Basics',
    subtitle: 'Foundations',
    description: 'Linux, Git, GitHub, and team collaboration flows.',
  },
  {
    title: 'Tools',
    subtitle: 'DevOps Stack',
    description: 'Docker, environments, and service-centric thinking.',
  },
  {
    title: 'CI/CD',
    subtitle: 'Pipelines',
    description: 'Automated build, test, and release workflows.',
  },
  {
    title: 'Cloud',
    subtitle: 'Deployment',
    description: 'Shipping services to cloud platforms with reliability.',
  },
  {
    title: 'Project',
    subtitle: 'Capstone',
    description: 'Team-based DevOps implementation from repo to production.',
  },
  {
    title: 'Deployment',
    subtitle: 'Launch',
    description: 'Final rollout, monitoring insights, and reflections.',
  },
]

export default function Roadmap() {
  return (
    <section
      id="roadmap"
      className="border-b border-slate-800/70 bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300/80">
              Training Flow / Roadmap
            </h2>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              A guided path from fundamentals to deployment-ready projects.
            </p>
          </div>
          <p className="max-w-md text-sm text-slate-300 md:text-right">
            The journey is structured as a step-by-step DevOps pipeline: starting
            with basics, layering tools and automation, and culminating in a
            real project that mirrors production delivery.
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-soft">
          <div className="relative grid gap-6 md:grid-cols-3">
            {roadmapSteps.map((step, index) => (
              <div
                key={step.title}
                className="relative flex flex-col gap-2 rounded-2xl border border-slate-800 bg-slate-950/60 p-4"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                  <span className="font-semibold uppercase tracking-[0.2em]">
                    {step.subtitle}
                  </span>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-500/40">
                    {index + 1}
                  </span>
                </div>
                <p className="text-sm font-semibold text-slate-50">
                  {step.title}
                </p>
                <p className="text-xs leading-relaxed text-slate-300">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs text-emerald-200/90">
            Outcome:{' '}
            <span className="font-semibold text-emerald-300">
              You leave with a working DevOps pipeline, a deployed project, and
              a story you can confidently present to recruiters and interviewers.
            </span>
          </p>
        </div>
      </div>
    </section>
  )
}

