export default function About() {
  return (
    <section
      id="about"
      className="border-b border-slate-800/70 bg-slate-950"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 sm:px-6 lg:flex-row lg:items-start lg:gap-16 lg:px-8 lg:py-20">
        <div className="flex-1 space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300/80">
            About the Program
          </h2>
          <p className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Industrial DevOps training designed for{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">
              future-ready engineers.
            </span>
          </p>
          <p className="text-sm leading-relaxed text-slate-300 md:text-base">
            The <span className="font-semibold text-emerald-300">DevOps Vibe Coding Program</span>{' '}
            is an immersive industrial training initiative that brings together the strengths
            of GUVI&apos;s industry practitioners and the academic excellence of{' '}
            <span className="font-semibold text-sky-300">Kongu Engineering College</span>.
          </p>
          <p className="text-sm leading-relaxed text-slate-300 md:text-base">
            Students learn how modern software teams ship reliable products using{' '}
            <span className="font-semibold">Git-based collaboration, containerization, CI/CD pipelines, cloud platforms, and automation</span>.
            The focus is on real-world workflows—not just tools in isolation.
          </p>
        </div>

        <div className="flex-1 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300/80">
                GUVI Industry Professionals
              </p>
              <p className="mt-2 text-sm text-slate-200">
                Sessions are led by engineers who build and ship products, bringing
                real DevOps scenarios into every lab and discussion.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300/80">
                Organized by KEC
              </p>
              <p className="mt-2 text-sm text-slate-200">
                Kongu Engineering College curates participants and ensures academic
                alignment, so skills map back to your curriculum and projects.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-4 text-xs text-emerald-50">
            <p className="font-semibold text-emerald-300">
              What you&apos;ll experience
            </p>
            <ul className="mt-2 space-y-1 text-[13px] text-emerald-50/90">
              <li>• Real DevOps pipelines from code to production</li>
              <li>• Mentorship from practitioners who use these tools daily</li>
              <li>• A capstone project that simulates a production rollout</li>
              <li>• Confidence to speak and execute DevOps in interviews and internships</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

