import { useMemo, useState } from 'react'
import { developers } from '../../data/developers'
import DeveloperModal from '../modals/DeveloperModal'

const developerFilters = ['All', 'Frontend', 'Backend', 'Mobile', 'UI/UX', 'PM/QA']

export default function DevelopersSection() {
  const [developerFilter, setDeveloperFilter] = useState('All')
  const [selectedDeveloper, setSelectedDeveloper] = useState(null)

  const filteredDevelopers = useMemo(() => {
    return developers.filter((developer) => developerFilter === 'All' || developer.role === developerFilter)
  }, [developerFilter])

  return (
    <>
      <section id="developers" className="bg-white/2 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">Our Developers</h2>
              <p className="mt-2 max-w-2xl text-sm text-zinc-300">
                Senior-minded builders across frontend, backend, mobile, and product.
              </p>
            </div>
          </div>

          <div className="mt-8 inline-flex flex-wrap items-center gap-2 rounded-2xl bg-white/3 p-1 ring-1 ring-white/10">
            {developerFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setDeveloperFilter(filter)}
                className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                  developerFilter === filter
                    ? 'bg-white/10 text-white ring-1 ring-white/10'
                    : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredDevelopers.map((developer) => (
              <article
                key={developer.id}
                className="rounded-2xl bg-white/3 p-5 ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:bg-white/5"
              >
                <img
                  src={developer.photo}
                  alt={developer.name}
                  className="h-20 w-20 rounded-full object-cover ring-1 ring-white/15"
                />
                <h3 className="mt-4 text-lg font-semibold text-white">{developer.name}</h3>
                <p className="text-sm text-violet-300">{developer.role}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {developer.skills.map((skill) => (
                    <span key={skill} className="rounded-md bg-white/10 px-2 py-1 text-xs text-white/80 ring-1 ring-white/10">
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-3 text-sm">
                  <a href={developer.linkedin} target="_blank" rel="noreferrer" className="text-zinc-300 hover:text-white">
                    LinkedIn
                  </a>
                  <a href={developer.github} target="_blank" rel="noreferrer" className="text-zinc-300 hover:text-white">
                    GitHub
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedDeveloper(developer)}
                  className="mt-6 inline-flex items-center justify-center rounded-xl bg-white/5 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/10"
                >
                  View profile
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <DeveloperModal developer={selectedDeveloper} onClose={() => setSelectedDeveloper(null)} />
    </>
  )
}
