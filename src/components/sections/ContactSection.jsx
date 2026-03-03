import { useState } from 'react'

const initialFormData = {
  fullName: '',
  email: '',
  service: 'Web',
  message: '',
  agree: false,
}

export default function ContactSection() {
  const [formData, setFormData] = useState(initialFormData)
  const [formErrors, setFormErrors] = useState({})
  const [formSuccess, setFormSuccess] = useState(false)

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
      setFormData(initialFormData)
    } else {
      setFormSuccess(false)
    }
  }

  return (
    <section id="contact" className="bg-white/2 py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">Contact</h2>
          <div className="mt-6 space-y-3 text-zinc-300">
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

          <div className="mt-8 rounded-2xl bg-linear-to-br from-violet-500/15 via-transparent to-fuchsia-500/10 p-5 ring-1 ring-white/10">
            <p className="text-sm font-semibold text-white/90">Map</p>
            <div className="mt-3 h-48 rounded-2xl bg-white/3 p-4 text-sm text-zinc-400 ring-1 ring-white/10">
              Static map block placeholder
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="rounded-2xl bg-white/3 p-6 ring-1 ring-white/10">
          <h3 className="text-xl font-semibold text-white">Request a Consultation</h3>

          <div className="mt-4 space-y-4">
            <div>
              <label htmlFor="fullName" className="mb-1 block text-sm text-zinc-300">
                Full Name *
              </label>
              <input
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                className="w-full rounded-2xl bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-zinc-500 ring-1 ring-white/10 outline-none transition focus-visible:ring-2 focus-visible:ring-violet-400/50"
              />
              {formErrors.fullName && <p className="mt-1 text-xs text-rose-300">{formErrors.fullName}</p>}
            </div>

            <div>
              <label htmlFor="email" className="mb-1 block text-sm text-zinc-300">
                Email *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full rounded-2xl bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-zinc-500 ring-1 ring-white/10 outline-none transition focus-visible:ring-2 focus-visible:ring-violet-400/50"
              />
              {formErrors.email && <p className="mt-1 text-xs text-rose-300">{formErrors.email}</p>}
            </div>

            <div>
              <label htmlFor="service" className="mb-1 block text-sm text-zinc-300">
                Service
              </label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleInputChange}
                className="w-full rounded-2xl bg-white/5 px-3 py-2.5 text-sm text-white ring-1 ring-white/10 outline-none transition focus-visible:ring-2 focus-visible:ring-violet-400/50"
              >
                <option className="bg-zinc-950">Web</option>
                <option className="bg-zinc-950">Mobile</option>
                <option className="bg-zinc-950">CRM</option>
                <option className="bg-zinc-950">Other</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="mb-1 block text-sm text-zinc-300">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={5}
                className="w-full rounded-2xl bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-zinc-500 ring-1 ring-white/10 outline-none transition focus-visible:ring-2 focus-visible:ring-violet-400/50"
              />
              {formErrors.message && <p className="mt-1 text-xs text-rose-300">{formErrors.message}</p>}
            </div>

            <label className="flex items-start gap-2 text-sm text-zinc-300">
              <input type="checkbox" name="agree" checked={formData.agree} onChange={handleInputChange} className="mt-1" />
              I agree to be contacted.
            </label>
            {formErrors.agree && <p className="-mt-3 text-xs text-rose-300">{formErrors.agree}</p>}

            <button
              type="submit"
              className="w-full rounded-xl bg-linear-to-r from-violet-500 to-fuchsia-500 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-fuchsia-500/10 ring-1 ring-white/10 transition hover:from-violet-400 hover:to-fuchsia-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
            >
              Send Request
            </button>

            {formSuccess && (
              <p className="rounded-xl bg-emerald-500/10 px-3 py-2 text-sm text-emerald-200 ring-1 ring-emerald-300/30">
                Thanks! We&apos;ll get back to you soon.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}
