export default function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(900px_circle_at_25%_20%,rgba(124,58,237,0.22),transparent_55%),radial-gradient(780px_circle_at_78%_25%,rgba(236,72,153,0.14),transparent_58%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium tracking-[0.18em] text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-linear-to-r from-violet-400 to-fuchsia-400" aria-hidden />
            PRODUCT TEAM
          </p>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-6xl">
            We build{' '}
            <span className="bg-linear-to-r from-violet-300 via-fuchsia-200 to-amber-200 bg-clip-text text-transparent">
              digital products
            </span>{' '}
            that scale.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-300">
            A product-focused development team for startups and growing businesses.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-xl bg-linear-to-r from-violet-500 to-fuchsia-500 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-fuchsia-500/10 ring-1 ring-white/10 transition hover:from-violet-400 hover:to-fuchsia-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
            >
              Get a Free Consultation
            </a>
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-xl bg-white/5 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/10"
            >
              View Projects
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-3xl bg-white/3 p-3 shadow-2xl shadow-black/40 ring-1 ring-white/10">
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1500&q=80"
                alt="Product development mockup"
                className="h-[360px] w-full object-cover transition duration-700 will-change-transform hover:scale-[1.02]"
              />
              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/35 via-black/0 to-black/0" />
            </div>
          </div>
          <div className="absolute -bottom-6 -left-4 rounded-2xl bg-zinc-950/70 px-4 py-3 text-sm ring-1 ring-white/10 backdrop-blur">
            <p className="font-semibold text-white">40+ Products Delivered</p>
            <p className="text-zinc-300">From MVP to scalable platforms</p>
          </div>
        </div>
      </div>
    </section>
  )
}
