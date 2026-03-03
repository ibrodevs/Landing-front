import { useState } from 'react'
import { navItems } from '../../constants/navigation'

export default function Header({ activeSection }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-zinc-950/55 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-3 text-white/90 transition hover:text-white">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/5 ring-1 ring-white/10">
            <span className="h-2.5 w-2.5 rounded-full bg-linear-to-r from-violet-400 to-fuchsia-400" />
          </span>
          <span className="text-sm font-semibold tracking-[0.18em]">LANDING IT</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`group relative rounded-lg px-3 py-2 text-sm font-medium transition ${
                activeSection === item.id ? 'text-white' : 'text-zinc-300 hover:text-white'
              } after:absolute after:inset-x-3 after:-bottom-[1px] after:h-px after:bg-linear-to-r after:from-violet-400 after:to-fuchsia-400 after:transition after:content-[''] ${
                activeSection === item.id ? 'after:opacity-100' : 'after:opacity-0 group-hover:after:opacity-60'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/15 transition hover:bg-white/10 md:hidden"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          <span className="text-lg text-white/90">☰</span>
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-zinc-950/70 px-4 py-4 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className={`rounded-xl px-4 py-3 text-sm font-medium ring-1 ring-white/10 transition ${
                  activeSection === item.id
                    ? 'bg-white/10 text-white'
                    : 'bg-white/5 text-white/90 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
