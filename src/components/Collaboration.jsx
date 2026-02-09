import guviLogo from '../assets/guvilogo.jpg'
import kecLogo from '../assets/keclogo.png'

export default function Collaboration() {
  return (
    <section
      id="collaboration"
      className="border-b border-slate-800/70 bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="rounded-3xl border border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
            <div className="flex flex-col items-center gap-6 md:flex-row md:items-center">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 rounded-2xl border border-emerald-500/30 bg-slate-950/70 px-4 py-2">
                  <img
                    src={guviLogo}
                    alt="GUVI"
                    className="h-8 w-auto"
                  />
                  <span className="text-sm font-semibold text-emerald-300">
                    GUVI
                  </span>
                </div>
                <span className="text-sm font-semibold text-slate-500">
                  ×
                </span>
                <div className="flex items-center gap-2 rounded-2xl border border-sky-500/40 bg-slate-950/70 px-4 py-2">
                  <img
                    src={kecLogo}
                    alt="Kongu Engineering College"
                    className="h-8 w-auto"
                  />
                  <span className="text-sm font-semibold text-sky-300">
                    KEC
                  </span>
                </div>
              </div>
            </div>

            <div className="max-w-xl text-center md:text-right">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300/80">
                Collaboration
              </p>
              <p className="mt-2 text-sm text-slate-200 sm:text-base">
                <span className="font-semibold text-emerald-300">
                  Powered by GUVI
                </span>{' '}
                for DevOps expertise and delivery,{' '}
                <span className="font-semibold text-sky-300">
                  organized by Kongu Engineering College
                </span>{' '}
                to give students a structured, career-focused industrial training experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

