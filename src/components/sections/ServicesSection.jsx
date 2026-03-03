import { services } from '../../data/services'

export default function ServicesSection() {
  return (
    <section id="services" className="bg-white/2 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">Services</h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-300">
              Clear scope, strong delivery, and pragmatic engineering — built around outcomes.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.id}
              className="rounded-2xl bg-white/3 p-6 ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:bg-white/5"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-2xl ring-1 ring-white/10" aria-hidden>
                {service.icon}
              </div>
              <h3 className="mt-5 text-xl font-semibold text-white">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">{service.description}</p>
              <p className="mt-6 text-sm font-semibold text-white/90">What you get</p>
              <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-[2px] text-violet-300">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
