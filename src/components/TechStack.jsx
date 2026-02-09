const stackItems = [
  {
    label: 'Git & GitHub',
    detail: 'Version control, branching strategies, and collaboration workflows.',
    accent: 'from-emerald-400 to-emerald-500',
    textColor: 'text-emerald-300',
    glow: 'group-hover:border-emerald-400/80 group-hover:shadow-[0_0_26px_rgba(52,211,153,0.55)]',
  },
  {
    label: 'Docker',
    detail: 'Containerization, images, and reproducible environments.',
    accent: 'from-sky-400 to-sky-500',
    textColor: 'text-sky-300',
    glow: 'group-hover:border-sky-400/80 group-hover:shadow-[0_0_26px_rgba(56,189,248,0.55)]',
  },
  {
    label: 'CI/CD',
    detail: 'Automated build, test, and deploy pipelines.',
    accent: 'from-violet-400 to-violet-500',
    textColor: 'text-violet-300',
    glow: 'group-hover:border-violet-400/80 group-hover:shadow-[0_0_26px_rgba(168,85,247,0.55)]',
  },
  {
    label: 'Cloud Basics',
    detail: 'Deploying and managing apps on modern cloud platforms.',
    accent: 'from-cyan-400 to-cyan-500',
    textColor: 'text-cyan-300',
    glow: 'group-hover:border-cyan-400/80 group-hover:shadow-[0_0_26px_rgba(34,211,238,0.55)]',
  },
  {
    label: 'Linux',
    detail: 'Shell, permissions, services, and environment management.',
    accent: 'from-emerald-300 to-emerald-400',
    textColor: 'text-emerald-200',
    glow: 'group-hover:border-emerald-300/80 group-hover:shadow-[0_0_26px_rgba(110,231,183,0.55)]',
  },
  {
    label: 'DevOps Automation',
    detail: 'Scripting, infrastructure-as-code mindset, and repeatable flows.',
    accent: 'from-amber-400 to-orange-500',
    textColor: 'text-amber-300',
    glow: 'group-hover:border-amber-400/80 group-hover:shadow-[0_0_26px_rgba(251,191,36,0.55)]',
  },
]

export default function TechStack() {
  return (
    <section
      id="techstack"
      className="border-b border-slate-800/70 bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300/80">
              Tech Stack Covered
            </h2>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Tools and workflows you&apos;ll actually use in the industry.
            </p>
          </div>
          <p className="max-w-md text-sm text-slate-300 md:text-right">
            Every module is tied to a toolchain and a concrete scenario:{' '}
            from collaborating on GitHub, to shipping Dockerized services, to
            automating delivery with CI/CD and cloud platforms.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {stackItems.map((item) => (
            <div
              key={item.label}
              className={`group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 p-4 shadow-sm transition hover:-translate-y-1 hover:bg-slate-900 hover:shadow-soft ${item.glow}`}
            >
              <div
                className={`pointer-events-none absolute inset-x-0 top-0 h-20 translate-y-[-40%] bg-gradient-to-r ${item.accent} opacity-0 blur-3xl transition group-hover:opacity-20`}
              />
              <div className="relative">
                <span
                  className={`inline-flex items-center rounded-full border border-slate-700 bg-slate-950/60 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${item.textColor} group-hover:border-transparent`}
                >
                  {item.label}
                </span>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

