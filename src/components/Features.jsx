const features = [
  {
    title: 'Industry Mentors',
    description:
      'Learn from DevOps engineers and solution architects who design, deploy, and maintain production systems.',
    icon: '👨‍🏫',
  },
  {
    title: 'Hands-on Projects',
    description:
      'Move beyond theory with guided labs, scenarios, and a capstone that mirrors real engineering challenges.',
    icon: '🛠️',
  },
  {
    title: 'DevOps Tools',
    description:
      'Git, GitHub, Docker, CI/CD pipelines, cloud basics, monitoring, and automation-focused practices.',
    icon: '⚙️',
  },
  {
    title: 'Career-Focused Training',
    description:
      'Map your skills to interview questions, hiring expectations, and the mindset companies look for.',
    icon: '🎯',
  },
  {
    title: 'Real-world Workflow',
    description:
      'Understand how code flows from developer laptops to cloud production environments with guardrails.',
    icon: '📈',
  },
]

export default function Features() {
  return (
    <section
      id="features"
      className="border-b border-slate-800/70 bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300/80">
            Why This Program?
          </h2>
          <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Everything you need to feel the{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">
              DevOps vibe
            </span>{' '}
            in modern engineering teams.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="group flex flex-col rounded-2xl border border-slate-800 bg-slate-900/60 p-5 shadow-sm transition hover:-translate-y-1 hover:border-emerald-400/70 hover:bg-slate-900 hover:shadow-soft"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-lg">
                  <span className="translate-y-px">{feature.icon}</span>
                </div>
                <h3 className="text-sm font-semibold text-slate-50">
                  {feature.title}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {feature.description}
              </p>
              <div className="mt-3 flex-1" />
              <div className="mt-2 h-[1px] w-10 rounded-full bg-gradient-to-r from-emerald-400/70 to-sky-400/50 opacity-0 transition group-hover:opacity-100" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

