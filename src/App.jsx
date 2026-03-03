import { useEffect, useMemo, useState } from 'react'
import { projects } from './data/projects'
import { developers } from './data/developers'
import { testimonials } from './data/testimonials'
import { services } from './data/services'

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'developers', label: 'Developers' },
  { id: 'contact', label: 'Contact' },
]

const projectFilters = ['All', 'Websites', 'Mobile Apps', 'CRM']
const developerFilters = ['All', 'Frontend', 'Backend', 'Mobile', 'UI/UX', 'PM/QA']

const techStack = ['React', 'Tailwind', 'Node.js', 'Python', 'Django', 'PostgreSQL', 'Docker', 'AWS']
const processSteps = ['Discovery', 'Design', 'Development', 'QA', 'Launch', 'Support']
const values = ['Transparency', 'Quality', 'Ownership', 'Fast delivery']

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const [projectFilter, setProjectFilter] = useState('All')
  const [projectSearch, setProjectSearch] = useState('')
  const [selectedProject, setSelectedProject] = useState(null)

  const [developerFilter, setDeveloperFilter] = useState('All')
  const [selectedDeveloper, setSelectedDeveloper] = useState(null)

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    service: 'Web',
    message: '',
    agree: false,
  })
  const [formErrors, setFormErrors] = useState({})
  const [formSuccess, setFormSuccess] = useState(false)

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id)
        }
      },
      { threshold: [0.25, 0.45, 0.65], rootMargin: '-20% 0px -55% 0px' },
    )

    sections.forEach((section) => observer.observe(section))

    return () => {
      sections.forEach((section) => observer.unobserve(section))
      observer.disconnect()
    }
  }, [])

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

  const filteredDevelopers = useMemo(() => {
    return developers.filter((developer) => developerFilter === 'All' || developer.role === developerFilter)
  }, [developerFilter])

  const handleInputChange = (event) => {
    const { name, value, type, checked } = event.target

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const errors = {}

    if (!formData.fullName.trim()) {
      errors.fullName = 'Full Name is required.'
    }

    if (!formData.email.trim()) {
      errors.email = 'Email is required.'
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address.'
    }

    if (!formData.message.trim()) {
      errors.message = 'Message is required.'
    }

    if (!formData.agree) {
      errors.agree = 'You must agree to be contacted.'
    }

    setFormErrors(errors)

    if (Object.keys(errors).length === 0) {
      setFormSuccess(true)
      setFormData({
        fullName: '',
        email: '',
        service: 'Web',
        message: '',
        agree: false,
      })
    } else {
      setFormSuccess(false)
    }
  }

  return (
    <div className="bg-slate-950 text-slate-100">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#home" className="flex items-center gap-2 font-semibold tracking-wide text-white">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-cyan-400" />
            LANDING IT
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  activeSection === item.id
                    ? 'bg-cyan-400 text-slate-950'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 md:hidden"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            <span className="text-lg">☰</span>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-white/10 bg-slate-900/95 px-4 py-4 md:hidden">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-lg px-4 py-3 text-sm ${
                    activeSection === item.id ? 'bg-cyan-400 text-slate-950' : 'bg-white/5 text-slate-100'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main>
        <section id="home" className="relative overflow-hidden px-4 pb-20 pt-28 sm:px-6 lg:px-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.25),transparent_40%),radial-gradient(circle_at_80%_15%,rgba(16,185,129,0.2),transparent_35%),linear-gradient(180deg,#020617,#0f172a)]" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="mb-4 inline-flex rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-cyan-200">
                Product Team
              </p>
              <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
                We build websites, mobile apps, and CRM systems that scale.
              </h1>
              <p className="mt-5 max-w-2xl text-lg text-slate-300">
                A product-focused development team for startups and growing businesses.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  Get a Free Consultation
                </a>
                <a
                  href="#projects"
                  className="rounded-xl border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  View Projects
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-3xl border border-white/15 bg-white/5 p-4 shadow-2xl backdrop-blur-sm">
                <img
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1500&q=80"
                  alt="Product development mockup"
                  className="h-[340px] w-full rounded-2xl object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -left-4 rounded-xl border border-white/20 bg-slate-900/80 px-4 py-3 text-sm backdrop-blur">
                <p className="font-semibold text-cyan-300">40+ Products Delivered</p>
                <p className="text-slate-300">From MVP to scalable platforms</p>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-3xl font-semibold text-white">About</h2>
            <p className="mt-4 max-w-4xl text-slate-300">
              We are a cross-functional IT company helping businesses launch and scale digital products with
              confidence. From first discovery sessions to post-launch support, we stay close to outcomes, not just
              tasks.
            </p>
            <p className="mt-4 max-w-4xl text-slate-300">
              Our team combines product thinking, engineering rigor, and clean delivery processes. We build systems
              that are maintainable, measurable, and ready for real growth.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {values.map((value) => (
              <article key={value} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h3 className="text-lg font-semibold text-cyan-300">{value}</h3>
                <p className="mt-2 text-sm text-slate-300">Built into every sprint, review, and release.</p>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h3 className="text-xl font-semibold text-white">Process</h3>
            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              {processSteps.map((step, index) => (
                <div key={step} className="flex items-center gap-3">
                  <span className="rounded-full bg-white/10 px-4 py-2 text-slate-100">{step}</span>
                  {index !== processSteps.length - 1 && <span className="text-cyan-300">→</span>}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <h3 className="text-xl font-semibold text-white">Tech Stack</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {techStack.map((item) => (
                <span key={item} className="rounded-full border border-cyan-300/35 bg-cyan-300/10 px-3 py-1 text-sm">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="bg-slate-900/70 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-semibold text-white">Services</h2>
            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              {services.map((service) => (
                <article key={service.id} className="rounded-2xl border border-white/10 bg-slate-950/70 p-6">
                  <div className="text-3xl" aria-hidden>
                    {service.icon}
                  </div>
                  <h3 className="mt-3 text-xl font-semibold text-white">{service.title}</h3>
                  <p className="mt-3 text-sm text-slate-300">{service.description}</p>
                  <p className="mt-5 text-sm font-semibold text-cyan-300">What you get</p>
                  <ul className="mt-2 space-y-2 text-sm text-slate-300">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-[2px] text-cyan-300">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold text-white">Our Projects</h2>

          <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {projectFilters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setProjectFilter(filter)}
                  className={`rounded-full px-4 py-2 text-sm transition ${
                    projectFilter === filter
                      ? 'bg-cyan-400 text-slate-950'
                      : 'border border-white/20 text-slate-200 hover:bg-white/10'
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
              className="w-full rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-sm text-white outline-none placeholder:text-slate-400 focus:border-cyan-300 lg:max-w-sm"
            />
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map((project) => (
              <article key={project.id} className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
                <img src={project.cover} alt={project.title} className="h-44 w-full object-cover" />
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                  <p className="mt-2 text-sm text-slate-300">{project.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-md bg-white/10 px-2 py-1 text-xs text-slate-200">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="mt-5 rounded-lg border border-cyan-300/40 px-3 py-2 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-300 hover:text-slate-950"
                  >
                    View case
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="developers" className="bg-slate-900/70 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-semibold text-white">Our Developers</h2>

            <div className="mt-6 flex flex-wrap gap-2">
              {developerFilters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setDeveloperFilter(filter)}
                  className={`rounded-full px-4 py-2 text-sm transition ${
                    developerFilter === filter
                      ? 'bg-emerald-400 text-slate-950'
                      : 'border border-white/20 text-slate-200 hover:bg-white/10'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredDevelopers.map((developer) => (
                <article key={developer.id} className="rounded-2xl border border-white/10 bg-slate-950/75 p-5">
                  <img
                    src={developer.photo}
                    alt={developer.name}
                    className="h-20 w-20 rounded-full border border-white/15 object-cover"
                  />
                  <h3 className="mt-4 text-lg font-semibold text-white">{developer.name}</h3>
                  <p className="text-sm text-emerald-300">{developer.role}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {developer.skills.map((skill) => (
                      <span key={skill} className="rounded-md bg-white/10 px-2 py-1 text-xs text-slate-200">
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center gap-3 text-sm">
                    <a href={developer.linkedin} target="_blank" rel="noreferrer" className="text-slate-300 hover:text-white">
                      LinkedIn
                    </a>
                    <a href={developer.github} target="_blank" rel="noreferrer" className="text-slate-300 hover:text-white">
                      GitHub
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedDeveloper(developer)}
                    className="mt-4 rounded-lg border border-emerald-300/40 px-3 py-2 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-300 hover:text-slate-950"
                  >
                    View profile
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="testimonials" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold text-white">Testimonials</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {testimonials.map((item) => (
              <article key={item.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-sm leading-relaxed text-slate-200">“{item.quote}”</p>
                <p className="mt-4 text-sm font-semibold text-cyan-300">{item.name}</p>
                <p className="text-xs text-slate-400">{item.company}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="bg-slate-900/70 py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <h2 className="text-3xl font-semibold text-white">Contact</h2>
              <div className="mt-6 space-y-3 text-slate-300">
                <p>
                  <span className="font-semibold text-white">Email:</span> hello@landingit.dev
                </p>
                <p>
                  <span className="font-semibold text-white">Phone:</span> +1 (555) 014-7721
                </p>
                <p>
                  <span className="font-semibold text-white">Location:</span> New York, USA
                </p>
                <p>
                  <span className="font-semibold text-white">Working hours:</span> Mon-Fri, 09:00-18:00
                </p>
              </div>

              <div className="mt-8 rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-400/20 via-transparent to-emerald-400/20 p-5">
                <p className="text-sm font-semibold text-cyan-200">Map</p>
                <div className="mt-3 h-48 rounded-xl border border-white/10 bg-slate-950/60 p-4 text-sm text-slate-400">
                  Static map block placeholder
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="rounded-2xl border border-white/10 bg-slate-950/75 p-6">
              <h3 className="text-xl font-semibold text-white">Request a Consultation</h3>

              <div className="mt-4 space-y-4">
                <div>
                  <label htmlFor="fullName" className="mb-1 block text-sm text-slate-300">
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2.5 text-sm outline-none focus:border-cyan-300"
                  />
                  {formErrors.fullName && <p className="mt-1 text-xs text-rose-300">{formErrors.fullName}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="mb-1 block text-sm text-slate-300">
                    Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2.5 text-sm outline-none focus:border-cyan-300"
                  />
                  {formErrors.email && <p className="mt-1 text-xs text-rose-300">{formErrors.email}</p>}
                </div>

                <div>
                  <label htmlFor="service" className="mb-1 block text-sm text-slate-300">
                    Service
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2.5 text-sm outline-none focus:border-cyan-300"
                  >
                    <option className="bg-slate-900">Web</option>
                    <option className="bg-slate-900">Mobile</option>
                    <option className="bg-slate-900">CRM</option>
                    <option className="bg-slate-900">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="mb-1 block text-sm text-slate-300">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5}
                    className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2.5 text-sm outline-none focus:border-cyan-300"
                  />
                  {formErrors.message && <p className="mt-1 text-xs text-rose-300">{formErrors.message}</p>}
                </div>

                <label className="flex items-start gap-2 text-sm text-slate-300">
                  <input
                    type="checkbox"
                    name="agree"
                    checked={formData.agree}
                    onChange={handleInputChange}
                    className="mt-1"
                  />
                  I agree to be contacted.
                </label>
                {formErrors.agree && <p className="-mt-3 text-xs text-rose-300">{formErrors.agree}</p>}

                <button
                  type="submit"
                  className="w-full rounded-xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
                >
                  Send Request
                </button>

                {formSuccess && (
                  <p className="rounded-lg border border-emerald-300/40 bg-emerald-400/10 px-3 py-2 text-sm text-emerald-200">
                    Thanks! We&apos;ll get back to you soon.
                  </p>
                )}
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-slate-950 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-semibold text-white">Landing IT</h3>
            <p className="mt-2 text-sm text-slate-400">
              Product-focused development for web, mobile, and business systems.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Quick Links</p>
            <div className="mt-2 flex flex-wrap gap-3 text-sm text-slate-300">
              {navItems.map((item) => (
                <a key={item.id} href={`#${item.id}`} className="hover:text-white">
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Social</p>
            <div className="mt-2 flex gap-3 text-sm text-slate-300">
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

        <p className="mx-auto mt-8 max-w-7xl text-xs text-slate-500">© {new Date().getFullYear()} Landing IT. All rights reserved.</p>
      </footer>

      {selectedProject && (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-slate-950/80 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-slate-900 p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-semibold text-white">{selectedProject.title}</h3>
              <button type="button" onClick={() => setSelectedProject(null)} className="text-slate-300 hover:text-white">
                ✕
              </button>
            </div>

            <img src={selectedProject.cover} alt={selectedProject.title} className="mt-4 h-52 w-full rounded-xl object-cover" />

            <div className="mt-5 space-y-3 text-sm text-slate-300">
              <p>
                <span className="font-semibold text-white">Problem:</span> {selectedProject.problem}
              </p>
              <p>
                <span className="font-semibold text-white">Solution:</span> {selectedProject.solution}
              </p>
              <p>
                <span className="font-semibold text-white">Result:</span> {selectedProject.result}
              </p>
              <p>
                <span className="font-semibold text-white">Duration:</span> {selectedProject.duration}
              </p>
              <p>
                <span className="font-semibold text-white">Tech stack:</span> {selectedProject.techStack.join(', ')}
              </p>
              <p>
                <span className="font-semibold text-white">Responsibilities:</span>{' '}
                {selectedProject.responsibilities.join(', ')}
              </p>
            </div>
          </div>
        </div>
      )}

      {selectedDeveloper && (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-slate-950/80 p-4">
          <div className="w-full max-w-xl rounded-2xl border border-white/10 bg-slate-900 p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-semibold text-white">{selectedDeveloper.name}</h3>
              <button type="button" onClick={() => setSelectedDeveloper(null)} className="text-slate-300 hover:text-white">
                ✕
              </button>
            </div>

            <p className="mt-2 text-sm text-emerald-300">{selectedDeveloper.role}</p>
            <p className="mt-4 text-sm text-slate-300">{selectedDeveloper.bio}</p>

            <div className="mt-4">
              <p className="text-sm font-semibold text-white">Stack</p>
              <p className="mt-1 text-sm text-slate-300">{selectedDeveloper.stack.join(', ')}</p>
            </div>

            <div className="mt-4">
              <p className="text-sm font-semibold text-white">Notable projects</p>
              <p className="mt-1 text-sm text-slate-300">{selectedDeveloper.notableProjects.join(', ')}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
