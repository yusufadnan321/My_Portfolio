import { useEffect, useState } from 'react'
import { Mail, ExternalLink, MapPin } from 'lucide-react'
import { supabase } from '../lib/supabase'
import LoadingSpinner from '../components/LoadingSpinner'

export default function Contact() {
  const [contact, setContact] = useState(null)
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('')

  useEffect(() => {
    supabase.from('contact_info').select('*').maybeSingle().then(({ data }) => {
      if (data) setContact(data)
      setLoading(false)
    })
  }, [])

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      setStatus('error')
      return
    }
    const mailtoLink = `mailto:${contact?.email || ''}?subject=${encodeURIComponent(
      form.subject || `Message from ${form.name}`
    )}&body=${encodeURIComponent(`Hi,\n\nMy name is ${form.name} (${form.email}).\n\n${form.message}`)}`
    window.location.href = mailtoLink
    setStatus('success')
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <LoadingSpinner />
      </div>
    )
  }

  const inputClass = "w-full px-3 py-2.5 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-colors"

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen transition-colors">
      {/* Header */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest">Get in Touch</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mt-2 mb-3 tracking-tight">Contact</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base max-w-xl">
            I'd love to hear from you. Whether it's a project idea, a question, or just a hello — reach out!
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 sm:gap-12">
          {/* Info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-5">Connect with me</h2>
              <div className="space-y-4">
                {contact?.email && (
                  <a href={`mailto:${contact.email}`} className="flex items-center gap-3 text-gray-600 dark:text-gray-300 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors group">
                    <div className="w-10 h-10 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 flex items-center justify-center group-hover:border-emerald-300 dark:group-hover:border-emerald-700 transition-colors">
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">Email</p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">{contact.email}</p>
                    </div>
                  </a>
                )}
                {contact?.location && (
                  <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                    <div className="w-10 h-10 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 flex items-center justify-center">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">Location</p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">{contact.location}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-4">Social Links</h3>
              <div className="flex flex-wrap gap-3">
                {contact?.linkedin_url && (
                  <a href={contact.linkedin_url} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-600 dark:text-gray-300 hover:text-emerald-700 dark:hover:text-emerald-400 hover:border-emerald-300 dark:hover:border-emerald-700 transition-colors text-sm font-medium">
                    <ExternalLink size={15} /> LinkedIn
                  </a>
                )}
                {contact?.github_url && (
                  <a href={contact.github_url} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-600 dark:text-gray-300 hover:text-emerald-700 dark:hover:text-emerald-400 hover:border-emerald-300 dark:hover:border-emerald-700 transition-colors text-sm font-medium">
                    <ExternalLink size={15} /> GitHub
                  </a>
                )}
                {contact?.twitter_url && (
                  <a href={contact.twitter_url} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-600 dark:text-gray-300 hover:text-emerald-700 dark:hover:text-emerald-400 hover:border-emerald-300 dark:hover:border-emerald-700 transition-colors text-sm font-medium">
                    <ExternalLink size={15} /> Twitter
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-5 sm:p-6 md:p-8">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-6">Send a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Name *</label>
                    <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your full name" className={inputClass} required />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Email *</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" className={inputClass} required />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Subject</label>
                  <input type="text" name="subject" value={form.subject} onChange={handleChange} placeholder="What's this about?" className={inputClass} />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Message *</label>
                  <textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell me about your project or inquiry..." rows={5} className={`${inputClass} resize-none`} required />
                </div>

                {status === 'success' && (
                  <p className="text-emerald-700 dark:text-emerald-400 text-sm font-medium bg-emerald-50 dark:bg-emerald-900/30 px-3 py-2 rounded-lg border border-emerald-200 dark:border-emerald-800">
                    Message sent! Your email client should open shortly.
                  </p>
                )}
                {status === 'error' && (
                  <p className="text-red-600 dark:text-red-400 text-sm font-medium bg-red-50 dark:bg-red-900/20 px-3 py-2 rounded-lg border border-red-200 dark:border-red-800">
                    Please fill in all required fields.
                  </p>
                )}

                <button type="submit" className="w-full bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 py-3 rounded-lg text-sm font-semibold hover:bg-gray-700 dark:hover:bg-white transition-colors flex items-center justify-center gap-2">
                  <Mail size={16} />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
