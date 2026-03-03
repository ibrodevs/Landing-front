import { testimonials } from '../../data/testimonials'

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">Testimonials</h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-300">What clients say after shipping together.</p>
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {testimonials.map((item) => (
          <article
            key={item.id}
            className="rounded-2xl bg-white/3 p-5 ring-1 ring-white/10 transition hover:bg-white/5"
          >
            <p className="text-sm leading-relaxed text-white/85">“{item.quote}”</p>
            <div className="mt-5">
              <p className="text-sm font-semibold text-white">{item.name}</p>
              <p className="text-xs text-zinc-400">{item.company}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
