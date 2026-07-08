import { useEffect, useState } from 'react'
import { supabase } from '../../../lib/supabase'

export default function ContactAdmin() {
  const [form, setForm] = useState({ email: '', linkedin_url: '', github_url: '', twitter_url: '', location: '' })
  const [id, setId] = useState(null)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.from('contact_info').select('*').maybeSingle().then(({ data }) => {
      if (data) {
        setId(data.id)
        setForm({
          email: data.email || '',
          linkedin_url: data.linkedin_url || '',
          github_url: data.github_url || '',
          twitter_url: data.twitter_url || '',
          location: data.location || '',
        })
      }
      setLoading(false)
    })
  }, [])

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setSaved(false)
    const payload = { ...form, updated_at: new Date().toISOString() }
    if (id) {
      await supabase.from('contact_info').update(payload).eq('id', id)
    } else {
      const { data } = await supabase.from('contact_info').insert(payload).select().maybeSingle()
      if (data) setId(data.id)
    }
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  if (loading) return <div className="text-gray-500 text-sm">Loading...</div>

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-1">Contact Information</h1>
      <p className="text-gray-500 text-sm mb-6">Update your contact details and social links.</p>

      <form onSubmit={handleSave} className="bg-white rounded-xl border border-gray-100 p-6 space-y-5">
        {[
          { label: 'Email Address', name: 'email', placeholder: 'you@email.com', type: 'email' },
          { label: 'LinkedIn URL', name: 'linkedin_url', placeholder: 'https://linkedin.com/in/yourprofile' },
          { label: 'GitHub URL', name: 'github_url', placeholder: 'https://github.com/yourusername' },
          { label: 'Twitter URL', name: 'twitter_url', placeholder: 'https://twitter.com/yourhandle' },
          { label: 'Location', name: 'location', placeholder: 'City, Country' },
        ].map((f) => (
          <div key={f.name}>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">{f.label}</label>
            <input
              type={f.type || 'text'}
              name={f.name}
              value={form[f.name]}
              onChange={handleChange}
              placeholder={f.placeholder}
              className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
        ))}

        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={saving}
            className="bg-gray-900 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-gray-700 transition-colors disabled:opacity-60"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
          {saved && <span className="text-emerald-600 text-sm font-medium">Saved successfully!</span>}
        </div>
      </form>
    </div>
  )
}
