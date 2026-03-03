export default function ProjectModal({ project, onClose }) {
  if (!project) return null

  return (
    <div className="fixed inset-0 z-60 grid place-items-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-zinc-950/85 p-6 ring-1 ring-white/10">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
          <button type="button" onClick={onClose} className="text-zinc-300 hover:text-white">
            ✕
          </button>
        </div>

        <img src={project.cover} alt={project.title} className="mt-4 h-52 w-full rounded-xl object-cover" />

        <div className="mt-5 space-y-3 text-sm text-zinc-300">
          <p>
            <span className="font-semibold text-white">Problem:</span> {project.problem}
          </p>
          <p>
            <span className="font-semibold text-white">Solution:</span> {project.solution}
          </p>
          <p>
            <span className="font-semibold text-white">Result:</span> {project.result}
          </p>
          <p>
            <span className="font-semibold text-white">Duration:</span> {project.duration}
          </p>
          <p>
            <span className="font-semibold text-white">Tech stack:</span> {project.techStack.join(', ')}
          </p>
          <p>
            <span className="font-semibold text-white">Responsibilities:</span> {project.responsibilities.join(', ')}
          </p>
        </div>
      </div>
    </div>
  )
}
