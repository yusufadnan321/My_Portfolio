import { useEffect, useState } from 'react'
import { supabase } from '../../../lib/supabase'

export default function HeroAdmin() {
  const [form, setForm] = useState({ name: '', title: '', bio: '', image_url: '', cv_url: '' })
  const [id, setId] = useState(null)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.from('hero').select('*').maybeSingle().then(({ data }) => {
      if (data) {
        setId(data.id)
        setForm({
          name: data.name || '',
          title: data.title || '',
          bio: data.bio || '',
          image_url: data.image_url || '',
          cv_url: data.cv_url || '',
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
      await supabase.from('hero').update(payload).eq('id', id)
    } else {
      const { data } = await supabase.from('hero').insert(payload).select().maybeSingle()
      if (data) setId(data.id)
    }
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  if (loading) return <div className="text-gray-500 text-sm">Loading...</div>

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-1">Hero Section</h1>
      <p className="text-gray-500 text-sm mb-6">Edit the landing section content.</p>

      <form onSubmit={handleSave} className="bg-white rounded-xl border border-gray-100 p-6 space-y-5">
        {[
          { label: 'Full Name', name: 'name', placeholder: 'John Doe' },
          { label: 'Title / Role', name: 'title', placeholder: 'Full Stack Developer' },
          { label: 'Profile Image URL', name: 'image_url', placeholder: 'https://...' },
          { label: 'CV / Resume URL', name: 'cv_url', placeholder: 'https://...' },
        ].map((f) => (
          <div key={f.name}>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">{f.label}</label>
            <input
              type="text"
              name={f.name}
              value={form[f.name]}
              onChange={handleChange}
              placeholder={f.placeholder}
              className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
        ))}

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Bio</label>
          <textarea
            name="bio"
            value={form.bio}
            onChange={handleChange}
            rows={4}
            placeholder="Write a short bio about yourself..."
            className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
          />
        </div>

        {form.image_url && (
          <div>
            <p className="text-xs text-gray-400 font-medium mb-2">Image Preview</p>
            <img src={form.image_url} alt="Preview" className="w-24 h-28 object-cover rounded-lg border border-gray-200" />
          </div>
        )}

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
