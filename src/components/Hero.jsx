export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-slate-800/60 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900"
    >
      <div className="pointer-events-none absolute inset-x-0 top-40 -z-10 h-96 bg-gradient-to-br from-emerald-500/10 via-sky-500/5 to-transparent blur-3xl" />

      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 pb-20 pt-24 text-center sm:px-6 sm:pt-28 lg:flex-row lg:items-start lg:gap-12 lg:px-8 lg:pb-28">
        <div className="flex-1 space-y-6 lg:text-left animate-fade-up">
          <p className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-300">
            Industrial DevOps Training · GUVI × KEC
          </p>

          <div className="space-y-3">
            <h1 className="text-balance text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl md:text-5xl lg:text-6xl">
              GUVI × KEC
              <span className="block bg-gradient-to-r from-emerald-400 via-emerald-300 to-sky-400 bg-clip-text text-transparent">
                DevOps Vibe Coding Program
              </span>
            </h1>
            <p className="text-base font-medium uppercase tracking-[0.22em] text-emerald-300/80 sm:text-sm">
              Industry-led DevOps Training for Future Engineers
            </p>
          </div>

          <p className="max-w-xl text-sm leading-relaxed text-slate-300 md:text-base">
            A curated industrial training experience where{' '}
            <span className="font-semibold text-emerald-300">GUVI&apos;s industry experts</span>{' '}
            mentor students of{' '}
            <span className="font-semibold text-sky-300">
              Kongu Engineering College
            </span>{' '}
            in modern DevOps practices, cloud, CI/CD, automation, and real-world engineering workflows.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href="#techstack"
              className="rounded-full bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-soft shadow-emerald-500/30 transition hover:bg-emerald-400"
            >
              View Curriculum
            </a>
            <a
              href="#roadmap"
              className="rounded-full border border-slate-700 bg-slate-900/60 px-6 py-2.5 text-sm font-semibold text-slate-50 transition hover:border-emerald-400/70 hover:bg-slate-900"
            >
              Get Started
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400 lg:justify-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/70 px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Industry Mentors
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/70 px-3 py-1">
              Hands-on DevOps Labs
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/70 px-3 py-1">
              Deployment-ready Project
            </span>
          </div>
        </div>

        <div className="flex-1 lg:pt-4">
          <div className="mx-auto max-w-md rounded-3xl border border-slate-800/80 bg-slate-900/60 p-5 shadow-soft backdrop-blur">
            <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-slate-400">
                DevOps Vibe Training Flow
              </p>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                Live + Hands-on
              </span>
            </div>

            <ol className="mt-4 space-y-3 text-xs text-slate-200">
              {[
                'Foundation: Linux, Git, collaboration workflows',
                'Core DevOps: Docker, containers & environments',
                'CI/CD: Automated build, test & delivery pipelines',
                'Cloud: Deploying on modern cloud platforms',
                'Project: Team-based DevOps capstone',
                'Launch: Deployment, monitoring & iteration',
              ].map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 px-3 py-2"
                >
                  <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-500/40">
                    {index + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>

            <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3 text-[11px] text-slate-400">
              <span>Powered by GUVI&apos;s DevOps Curriculum</span>
              <span className="text-emerald-300">For KEC Innovators</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

