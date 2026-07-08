import { useEffect, useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { supabase } from '../../../lib/supabase'

const emptyJourneyItem = { period: '', title: '', company: '', location: '', description: '' }

export default function AboutAdmin() {
  const [form, setForm] = useState({
    headline: '', bio: '', years_exp: 0, projects_count: 0, awards_count: 0, clients_count: 0, philosophy_quote: '',
  })
  const [journey, setJourney] = useState([])
  const [id, setId] = useState(null)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.from('about').select('*').maybeSingle().then(({ data }) => {
      if (data) {
        setId(data.id)
        setForm({
          headline: data.headline || '',
          bio: data.bio || '',
          years_exp: data.years_exp || 0,
          projects_count: data.projects_count || 0,
          awards_count: data.awards_count || 0,
          clients_count: data.clients_count || 0,
          philosophy_quote: data.philosophy_quote || '',
        })
        setJourney(Array.isArray(data.journey) ? data.journey : [])
      }
      setLoading(false)
    })
  }, [])

  const handleChange = (e) => {
    const val = e.target.type === 'number' ? Number(e.target.value) : e.target.value
    setForm((f) => ({ ...f, [e.target.name]: val }))
  }

  const handleJourneyChange = (idx, field, val) => {
    setJourney((j) => j.map((item, i) => (i === idx ? { ...item, [field]: val } : item)))
  }

  const addJourney = () => setJourney((j) => [...j, { ...emptyJourneyItem }])
  const removeJourney = (idx) => setJourney((j) => j.filter((_, i) => i !== idx))

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setSaved(false)
    const payload = { ...form, journey, updated_at: new Date().toISOString() }
    if (id) {
      await supabase.from('about').update(payload).eq('id', id)
    } else {
      const { data } = await supabase.from('about').insert(payload).select().maybeSingle()
      if (data) setId(data.id)
    }
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  if (loading) return <div className="text-gray-500 text-sm">Loading...</div>

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-1">About Page</h1>
      <p className="text-gray-500 text-sm mb-6">Edit your About page content.</p>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Basic Info */}
        <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
          <h2 className="font-bold text-gray-900">Basic Information</h2>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Headline</label>
            <input
              type="text"
              name="headline"
              value={form.headline}
              onChange={handleChange}
              placeholder="Building Digital Experiences."
              className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Bio</label>
            <textarea
              name="bio"
              value={form.bio}
              onChange={handleChange}
              rows={5}
              placeholder="Write your about bio..."
              className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Design Philosophy Quote</label>
            <input
              type="text"
              name="philosophy_quote"
              value={form.philosophy_quote}
              onChange={handleChange}
              placeholder='"Your philosophy quote..."'
              className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <h2 className="font-bold text-gray-900 mb-4">Stats</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Years Experience', name: 'years_exp' },
              { label: 'Projects', name: 'projects_count' },
              { label: 'Awards', name: 'awards_count' },
              { label: 'Clients', name: 'clients_count' },
            ].map((s) => (
              <div key={s.name}>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">{s.label}</label>
                <input
                  type="number"
                  name={s.name}
                  value={form[s.name]}
                  onChange={handleChange}
                  min={0}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Journey */}
        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-900">Professional Journey</h2>
            <button
              type="button"
              onClick={addJourney}
              className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 border border-emerald-200 px-3 py-1.5 rounded-lg hover:bg-emerald-50 transition-colors"
            >
              <Plus size={13} /> Add Item
            </button>
          </div>
          {journey.length === 0 && (
            <p className="text-gray-400 text-sm text-center py-4">No journey items yet. Click "Add Item" to start.</p>
          )}
          <div className="space-y-4">
            {journey.map((item, idx) => (
              <div key={idx} className="border border-gray-100 rounded-lg p-4 bg-gray-50">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-xs font-semibold text-gray-400">Item {idx + 1}</span>
                  <button type="button" onClick={() => removeJourney(idx)} className="text-red-400 hover:text-red-600 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { field: 'period', placeholder: '2022 — Present' },
                    { field: 'title', placeholder: 'Job Title' },
                    { field: 'company', placeholder: 'Company Name' },
                    { field: 'location', placeholder: 'City, Country' },
                  ].map(({ field, placeholder }) => (
                    <input
                      key={field}
                      type="text"
                      value={item[field]}
                      onChange={(e) => handleJourneyChange(idx, field, e.target.value)}
                      placeholder={placeholder}
                      className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white"
                    />
                  ))}
                </div>
                <textarea
                  value={item.description}
                  onChange={(e) => handleJourneyChange(idx, 'description', e.target.value)}
                  placeholder="Brief description of your role and accomplishments..."
                  rows={2}
                  className="mt-3 w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none bg-white"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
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
