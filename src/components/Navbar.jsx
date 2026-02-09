import { useState } from 'react'
import guviLogo from '../assets/guvi.png'
import kecLogo from '../assets/keclogo.png'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Why This Program', href: '#features' },
  { label: 'Tech Stack', href: '#techstack' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'Collaboration', href: '#collaboration' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const handleNavClick = () => {
    setOpen(false)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-800/70 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <img
              src={guviLogo}
              alt="GUVI"
              className="h-7 w-auto sm:h-8"
            />
            <span className="text-sm font-semibold">
              <span className="text-emerald-400">GUVI</span>
              <span className="px-1 text-slate-100">|</span>
              <span className="text-sky-400">HCL</span>
            </span>
          </div>
          <span className="text-slate-500 text-xs sm:text-sm">
            ×
          </span>
          <div className="flex items-center gap-2">
            <img
              src={kecLogo}
              alt="Kongu Engineering College"
              className="h-7 w-auto sm:h-8"
            />
            <span className="text-sm font-semibold text-sky-400">
              KEC
            </span>
          </div>
        </div>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-200 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-emerald-400"
              onClick={handleNavClick}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <a
          href="#roadmap"
          className="hidden rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-400 md:inline-flex"
        >
          Get Started
        </a>

        {/* Mobile menu button */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/70 p-2 text-slate-200 shadow-sm transition hover:border-emerald-400 hover:text-emerald-300 md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          <span
            className={`block h-0.5 w-5 transform rounded-full bg-current transition ${
              open ? 'translate-y-0.5 rotate-45' : '-translate-y-0.5'
            }`}
          />
          <span
            className={`mt-0.5 block h-0.5 w-5 transform rounded-full bg-current transition ${
              open ? '-translate-y-0.5 -rotate-45' : 'translate-y-0.5'
            }`}
          />
        </button>
      </div>

      {/* Mobile nav panel */}
      <div
        className={`md:hidden ${
          open ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
        } overflow-hidden border-t border-slate-800/80 bg-slate-950/95 backdrop-blur-md transition-all duration-200`}
      >
        <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 pb-4 pt-2 text-sm font-medium text-slate-200 sm:px-6 lg:px-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-2 py-2 transition hover:bg-slate-900 hover:text-emerald-300"
              onClick={handleNavClick}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#roadmap"
            className="mt-2 inline-flex items-center justify-center rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-400"
            onClick={handleNavClick}
          >
            Get Started
          </a>
        </nav>
      </div>
    </header>
  )
}

