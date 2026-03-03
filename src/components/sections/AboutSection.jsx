const techStack = ['React', 'Tailwind', 'Node.js', 'Python', 'Django', 'PostgreSQL', 'Docker', 'AWS']
const processSteps = ['Discovery', 'Design', 'Development', 'QA', 'Launch', 'Support']
const values = ['Transparency', 'Quality', 'Ownership', 'Fast delivery']

export default function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">About</h2>
        <p className="mt-5 max-w-4xl text-zinc-300">
          We are a cross-functional IT company helping businesses launch and scale digital products with confidence.
          From first discovery sessions to post-launch support, we stay close to outcomes, not just tasks.
        </p>
        <p className="mt-4 max-w-4xl text-zinc-300">
          Our team combines product thinking, engineering rigor, and clean delivery processes. We build systems that are
          maintainable, measurable, and ready for real growth.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {values.map((value) => (
          <article
            key={value}
            className="rounded-2xl bg-white/3 p-5 ring-1 ring-white/10 transition hover:bg-white/5"
          >
            <h3 className="text-lg font-semibold text-white">{value}</h3>
            <p className="mt-2 text-sm text-zinc-300">Built into every sprint, review, and release.</p>
          </article>
        ))}
      </div>

      <div className="mt-12 rounded-2xl bg-white/3 p-6 ring-1 ring-white/10">
        <h3 className="text-xl font-semibold text-white">Process</h3>
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          {processSteps.map((step, index) => (
            <div key={step} className="flex items-center gap-3">
              <span className="rounded-full bg-white/10 px-4 py-2 text-white/90 ring-1 ring-white/10">{step}</span>
              {index !== processSteps.length - 1 && <span className="text-white/35">→</span>}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10">
        <h3 className="text-xl font-semibold text-white">Tech Stack</h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {techStack.map((item) => (
            <span
              key={item}
              className="rounded-full bg-white/5 px-3 py-1 text-sm text-white/85 ring-1 ring-white/10"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
