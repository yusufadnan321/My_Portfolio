import { useEffect, useState } from 'react'
import { Plus, Trash2, Edit2, X, Star, StarOff, ChevronUp, ChevronDown } from 'lucide-react'
import { supabase } from '../../../lib/supabase'

const emptyForm = {
  title: '', issuer: '', issued_date: '', description: '', verify_url: '', image_url: '', icon: 'award', is_featured: false,
}

const ICONS = ['award', 'code', 'cloud', 'palette', 'shield', 'chart', 'zap']

function CertForm({ initial, onSave, onCancel, saving }) {
  const [form, setForm] = useState({ ...emptyForm, ...(initial || {}) })

  const handleChange = (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm((f) => ({ ...f, [e.target.name]: val }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(form)
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-bold text-gray-900">{initial?.id ? 'Edit Certification' : 'Add Certification'}</h2>
        <button type="button" onClick={onCancel} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: 'Title *', name: 'title', placeholder: 'AWS Certified Developer' },
            { label: 'Issuer *', name: 'issuer', placeholder: 'Amazon Web Services' },
            { label: 'Issued Date', name: 'issued_date', placeholder: 'Oct 2023' },
            { label: 'Verify URL', name: 'verify_url', placeholder: 'https://credly.com/...' },
          ].map((f) => (
            <div key={f.name}>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">{f.label}</label>
              <input type="text" name={f.name} value={form[f.name]} onChange={handleChange}
                required={f.label.endsWith('*')} placeholder={f.placeholder}
                className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent" />
            </div>
          ))}
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">Certificate Image URL</label>
          <input type="url" name="image_url" value={form.image_url} onChange={handleChange}
            placeholder="https://..."
            className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">Description</label>
          <textarea name="description" value={form.description} onChange={handleChange} rows={3}
            placeholder="Brief description of what this certification covers..."
            className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">Icon</label>
          <select name="icon" value={form.icon} onChange={handleChange}
            className="px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white">
            {ICONS.map((i) => <option key={i} value={i}>{i}</option>)}
          </select>
        </div>
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" name="is_featured" checked={form.is_featured} onChange={handleChange}
            className="w-4 h-4 rounded accent-emerald-600" />
          <span className="text-sm text-gray-700 font-medium">Feature on homepage and certifications page</span>
        </label>
        <div className="flex items-center gap-3 pt-2">
          <button type="submit" disabled={saving}
            className="bg-gray-900 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-gray-700 transition-colors disabled:opacity-60">
            {saving ? 'Saving...' : (initial?.id ? 'Save Changes' : 'Add Certification')}
          </button>
          <button type="button" onClick={onCancel} className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Cancel</button>
        </div>
      </form>
    </div>
  )
}

export default function CertificationsAdmin() {
  const [certifications, setCertifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [saving, setSaving] = useState(false)

  const fetchData = async () => {
    const { data } = await supabase.from('certifications').select('*').order('sort_order')
    if (data) setCertifications(data)
    setLoading(false)
  }

  useEffect(() => { fetchData() }, [])

  const handleSave = async (form) => {
    setSaving(true)
    const { title, issuer, issued_date, description, verify_url, image_url, icon, is_featured } = form
    const payload = { title, issuer, issued_date, description, verify_url, image_url, icon, is_featured }
    if (editItem?.id) {
      await supabase.from('certifications').update(payload).eq('id', editItem.id)
    } else {
      await supabase.from('certifications').insert({ ...payload, sort_order: getNextSortOrder() })
    }
    setShowForm(false)
    setEditItem(null)
    await fetchData()
    setSaving(false)
  }

  const getNextSortOrder = () => {
    if (certifications.length === 0) return 0
    return Math.max(...certifications.map((cert) => cert.sort_order ?? 0)) + 1
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this certification?')) return
    await supabase.from('certifications').delete().eq('id', id)
    await fetchData()
  }

  const toggleFeatured = async (cert) => {
    await supabase.from('certifications').update({ is_featured: !cert.is_featured }).eq('id', cert.id)
    setCertifications((c) => c.map((cc) => cc.id === cert.id ? { ...cc, is_featured: !cc.is_featured } : cc))
  }

  const moveCertification = async (cert, direction) => {
    const currentIndex = certifications.findIndex((item) => item.id === cert.id)
    const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1

    if (currentIndex < 0 || targetIndex < 0 || targetIndex >= certifications.length) return

    const target = certifications[targetIndex]
    const currentSortOrder = cert.sort_order ?? currentIndex
    const targetSortOrder = target.sort_order ?? targetIndex

    await Promise.all([
      supabase.from('certifications').update({ sort_order: targetSortOrder }).eq('id', cert.id),
      supabase.from('certifications').update({ sort_order: currentSortOrder }).eq('id', target.id),
    ])

    await fetchData()
  }

  if (loading) return <div className="text-gray-500 text-sm">Loading...</div>

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Certifications</h1>
          <p className="text-gray-500 text-sm">Manage your professional certifications.</p>
        </div>
        {!showForm && !editItem && (
          <button onClick={() => setShowForm(true)}
            className="flex items-center gap-1.5 bg-gray-900 text-white px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-gray-700 transition-colors">
            <Plus size={15} /> Add Certification
          </button>
        )}
      </div>

      {(showForm || editItem) && (
        <div className="mb-6">
          <CertForm initial={editItem} onSave={handleSave} onCancel={() => { setShowForm(false); setEditItem(null) }} saving={saving} />
        </div>
      )}

      <div className="space-y-3">
        {certifications.map((cert) => (
          <div key={cert.id} className="bg-white rounded-xl border border-gray-100 p-4 flex items-center gap-4">
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-gray-900 text-sm">{cert.title}</h3>
              <p className="text-gray-500 text-xs">{cert.issuer} · {cert.issued_date}</p>
              {cert.description && (
                <p className="text-gray-400 text-xs mt-1 line-clamp-2">{cert.description}</p>
              )}
            </div>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <div className="flex flex-col gap-1">
                <button
                  onClick={() => moveCertification(cert, 'up')}
                  disabled={certifications[0]?.id === cert.id}
                  className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-50 rounded-md transition-colors disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-gray-400"
                  title="Move up"
                >
                  <ChevronUp size={15} />
                </button>
                <button
                  onClick={() => moveCertification(cert, 'down')}
                  disabled={certifications[certifications.length - 1]?.id === cert.id}
                  className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-50 rounded-md transition-colors disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-gray-400"
                  title="Move down"
                >
                  <ChevronDown size={15} />
                </button>
              </div>
              {cert.is_featured && (
                <span className="text-xs bg-amber-50 text-amber-600 border border-amber-200 px-2 py-0.5 rounded font-medium">Featured</span>
              )}
              <button onClick={() => toggleFeatured(cert)}
                className={`p-1.5 rounded-md transition-colors ${cert.is_featured ? 'text-amber-500 bg-amber-50' : 'text-gray-300 hover:text-amber-400 hover:bg-amber-50'}`}
                title={cert.is_featured ? 'Remove from featured' : 'Mark as featured'}>
                {cert.is_featured ? <Star size={15} fill="currentColor" /> : <StarOff size={15} />}
              </button>
              <button onClick={() => { setEditItem(cert); setShowForm(false) }}
                className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-md transition-colors">
                <Edit2 size={15} />
              </button>
              <button onClick={() => handleDelete(cert.id)}
                className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors">
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
        {certifications.length === 0 && !showForm && (
          <div className="text-center py-12 text-gray-400 bg-white rounded-xl border border-gray-100">
            <p className="text-lg font-medium">No certifications yet</p>
          </div>
        )}
      </div>
    </div>
  )
}
