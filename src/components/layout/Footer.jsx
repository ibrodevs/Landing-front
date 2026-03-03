import { navItems } from '../../constants/navigation'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/20 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
        <div>
          <h3 className="text-sm font-semibold tracking-[0.18em] text-white/90">LANDING IT</h3>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Product-focused development for web, mobile, and business systems.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Quick Links</p>
          <div className="mt-3 flex flex-wrap gap-3 text-sm text-zinc-300">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="transition hover:text-white">
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Social</p>
          <div className="mt-3 flex gap-3 text-sm text-zinc-300">
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="hover:text-white">
              LinkedIn
            </a>
            <a href="https://github.com/" target="_blank" rel="noreferrer" className="hover:text-white">
              GitHub
            </a>
            <a href="https://x.com/" target="_blank" rel="noreferrer" className="hover:text-white">
              X
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6">
        <p className="text-xs text-zinc-500">© {new Date().getFullYear()} Landing IT. All rights reserved.</p>
      </div>
    </footer>
  )
}
