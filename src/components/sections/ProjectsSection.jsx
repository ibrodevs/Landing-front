import { useMemo, useState } from 'react'
import { projects } from '../../data/projects'
import ProjectModal from '../modals/ProjectModal'

const projectFilters = ['All', 'Websites', 'Mobile Apps', 'CRM']

export default function ProjectsSection() {
  const [projectFilter, setProjectFilter] = useState('All')
  const [projectSearch, setProjectSearch] = useState('')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects = useMemo(() => {
    const query = projectSearch.trim().toLowerCase()

    return projects.filter((project) => {
      const matchesFilter = projectFilter === 'All' || project.category === projectFilter
      const matchesQuery =
        query.length === 0 ||
        project.title.toLowerCase().includes(query) ||
        project.tags.some((tag) => tag.toLowerCase().includes(query))

      return matchesFilter && matchesQuery
    })
  }, [projectFilter, projectSearch])

  return (
    <>
      <section id="projects" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">Our Projects</h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-300">Selected work with measurable impact.</p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-2xl bg-white/3 p-1 ring-1 ring-white/10">
            {projectFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setProjectFilter(filter)}
                className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                  projectFilter === filter
                    ? 'bg-white/10 text-white ring-1 ring-white/10'
                    : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={projectSearch}
            onChange={(event) => setProjectSearch(event.target.value)}
            placeholder="Search by title or tags..."
            className="w-full rounded-2xl bg-white/3 px-4 py-3 text-sm text-white placeholder:text-zinc-500 ring-1 ring-white/10 outline-none transition focus-visible:ring-2 focus-visible:ring-violet-400/50 lg:max-w-sm"
          />
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group overflow-hidden rounded-2xl bg-white/3 ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:bg-white/5"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.cover}
                  alt={project.title}
                  className="h-44 w-full object-cover transition duration-700 will-change-transform group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/40 via-black/0 to-black/0" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">{project.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-md bg-white/10 px-2 py-1 text-xs text-white/80 ring-1 ring-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="mt-6 inline-flex items-center justify-center rounded-xl bg-white/5 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/10"
                >
                  View case
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  )
}
