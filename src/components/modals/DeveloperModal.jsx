export default function DeveloperModal({ developer, onClose }) {
  if (!developer) return null

  return (
    <div className="fixed inset-0 z-60 grid place-items-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="w-full max-w-xl rounded-2xl bg-zinc-950/85 p-6 ring-1 ring-white/10">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-semibold text-white">{developer.name}</h3>
          <button type="button" onClick={onClose} className="text-zinc-300 hover:text-white">
            ✕
          </button>
        </div>

        <p className="mt-2 text-sm text-violet-300">{developer.role}</p>
        <p className="mt-4 text-sm text-zinc-300">{developer.bio}</p>

        <div className="mt-4">
          <p className="text-sm font-semibold text-white">Stack</p>
          <p className="mt-1 text-sm text-zinc-300">{developer.stack.join(', ')}</p>
        </div>

        <div className="mt-4">
          <p className="text-sm font-semibold text-white">Notable projects</p>
          <p className="mt-1 text-sm text-zinc-300">{developer.notableProjects.join(', ')}</p>
        </div>
      </div>
    </div>
  )
}
