import { useEffect, useState } from 'react'
import { Plus, Trash2, Edit2, X } from 'lucide-react'
import { supabase } from '../../../lib/supabase'

const emptyForm = { institution: '', degree: '', period: '', image_url: '', badge: '', coursework: '', achievements: '' }

function EduForm({ initial, onSave, onCancel, saving }) {
  const [form, setForm] = useState({
    ...emptyForm,
    ...(initial || {}),
    coursework: Array.isArray(initial?.coursework) ? initial.coursework.join(', ') : (initial?.coursework || ''),
    achievements: Array.isArray(initial?.achievements)
      ? initial.achievements.map((a) => (typeof a === 'string' ? a : a.text)).join('\n')
      : '',
  })

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const coursework = form.coursework.split(',').map((c) => c.trim()).filter(Boolean)
    const achievements = form.achievements.split('\n').map((a) => ({ text: a.trim() })).filter((a) => a.text)
    onSave({ ...form, coursework, achievements })
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-bold text-gray-900">{initial?.id ? 'Edit Education' : 'Add Education'}</h2>
        <button type="button" onClick={onCancel} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: 'Institution *', name: 'institution', placeholder: 'University Name' },
            { label: 'Degree *', name: 'degree', placeholder: 'B.S. Computer Science' },
            { label: 'Period *', name: 'period', placeholder: '2018 — 2022' },
            { label: 'Badge (e.g. Honors)', name: 'badge', placeholder: 'Honors' },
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
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">Institution Image URL</label>
          <input type="url" name="image_url" value={form.image_url} onChange={handleChange}
            placeholder="https://..."
            className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">Key Coursework (comma-separated)</label>
          <input type="text" name="coursework" value={form.coursework} onChange={handleChange}
            placeholder="Data Structures, Algorithms, Web Development"
            className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">Achievements (one per line)</label>
          <textarea name="achievements" value={form.achievements} onChange={handleChange} rows={4}
            placeholder="Graduated with Distinction&#10;Lead Researcher&#10;Dean's List"
            className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none" />
        </div>
        <div className="flex items-center gap-3 pt-2">
          <button type="submit" disabled={saving}
            className="bg-gray-900 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-gray-700 transition-colors disabled:opacity-60">
            {saving ? 'Saving...' : (initial?.id ? 'Save Changes' : 'Add Education')}
          </button>
          <button type="button" onClick={onCancel} className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Cancel</button>
        </div>
      </form>
    </div>
  )
}

export default function EducationAdmin() {
  const [education, setEducation] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [saving, setSaving] = useState(false)

  const fetchData = async () => {
    const { data } = await supabase.from('education').select('*').order('sort_order')
    if (data) setEducation(data)
    setLoading(false)
  }

  useEffect(() => { fetchData() }, [])

  const handleSave = async (form) => {
    setSaving(true)
    const { institution, degree, period, image_url, badge, coursework, achievements } = form
    const payload = { institution, degree, period, image_url, badge, coursework, achievements }
    if (editItem?.id) {
      await supabase.from('education').update(payload).eq('id', editItem.id)
    } else {
      await supabase.from('education').insert({ ...payload, sort_order: education.length })
    }
    setShowForm(false)
    setEditItem(null)
    await fetchData()
    setSaving(false)
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this education entry?')) return
    await supabase.from('education').delete().eq('id', id)
    setEducation((e) => e.filter((ed) => ed.id !== id))
  }

  if (loading) return <div className="text-gray-500 text-sm">Loading...</div>

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Education</h1>
          <p className="text-gray-500 text-sm">Manage your academic history.</p>
        </div>
        {!showForm && !editItem && (
          <button onClick={() => setShowForm(true)}
            className="flex items-center gap-1.5 bg-gray-900 text-white px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-gray-700 transition-colors">
            <Plus size={15} /> Add Education
          </button>
        )}
      </div>

      {(showForm || editItem) && (
        <div className="mb-6">
          <EduForm initial={editItem} onSave={handleSave} onCancel={() => { setShowForm(false); setEditItem(null) }} saving={saving} />
        </div>
      )}

      <div className="space-y-4">
        {education.map((edu) => (
          <div key={edu.id} className="bg-white rounded-xl border border-gray-100 p-5 flex gap-4">
            <div className="flex-1">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold text-gray-900">{edu.institution}</h3>
                  <p className="text-gray-500 text-sm">{edu.degree}</p>
                  <p className="text-emerald-600 text-xs font-medium mt-0.5">{edu.period}</p>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <button onClick={() => { setEditItem(edu); setShowForm(false) }}
                    className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-md transition-colors">
                    <Edit2 size={15} />
                  </button>
                  <button onClick={() => handleDelete(edu.id)}
                    className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors">
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
              {edu.coursework?.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {edu.coursework.slice(0, 4).map((c) => (
                    <span key={c} className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded">{c}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        {education.length === 0 && !showForm && (
          <div className="text-center py-12 text-gray-400 bg-white rounded-xl border border-gray-100">
            <p className="text-lg font-medium">No education entries yet</p>
          </div>
        )}
      </div>
    </div>
  )
}
