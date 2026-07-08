import { useEffect, useState } from 'react'
import { Plus, Trash2, GripVertical } from 'lucide-react'
import { supabase } from '../../../lib/supabase'

const empty = { name: '', category: 'Frontend', proficiency: 80 }

export default function SkillsAdmin() {
  const [skills, setSkills] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ ...empty })
  const [saving, setSaving] = useState(false)
  const [editId, setEditId] = useState(null)

  const fetchSkills = async () => {
    const { data } = await supabase.from('skills').select('*').order('sort_order')
    if (data) setSkills(data)
    setLoading(false)
  }

  useEffect(() => { fetchSkills() }, [])

  const handleChange = (e) => {
    const val = e.target.name === 'proficiency' ? Number(e.target.value) : e.target.value
    setForm((f) => ({ ...f, [e.target.name]: val }))
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    if (editId) {
      await supabase.from('skills').update(form).eq('id', editId)
      setEditId(null)
    } else {
      const sortOrder = skills.length
      await supabase.from('skills').insert({ ...form, sort_order: sortOrder })
    }
    setForm({ ...empty })
    await fetchSkills()
    setSaving(false)
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this skill?')) return
    await supabase.from('skills').delete().eq('id', id)
    setSkills((s) => s.filter((sk) => sk.id !== id))
  }

  const handleEdit = (skill) => {
    setEditId(skill.id)
    setForm({ name: skill.name, category: skill.category, proficiency: skill.proficiency })
  }

  const cancelEdit = () => {
    setEditId(null)
    setForm({ ...empty })
  }

  const categories = ['Frontend', 'Backend', 'Tools', 'Mobile', 'Database', 'Other']
  const grouped = skills.reduce((acc, s) => {
    if (!acc[s.category]) acc[s.category] = []
    acc[s.category].push(s)
    return acc
  }, {})

  if (loading) return <div className="text-gray-500 text-sm">Loading...</div>

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-1">Skills</h1>
      <p className="text-gray-500 text-sm mb-6">Manage your skills and technologies.</p>

      {/* Add/Edit form */}
      <div className="bg-white rounded-xl border border-gray-100 p-6 mb-6">
        <h2 className="font-bold text-gray-900 mb-4">{editId ? 'Edit Skill' : 'Add New Skill'}</h2>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Skill Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="e.g. React"
                className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Category</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white"
              >
                {categories.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Proficiency ({form.proficiency}%)</label>
              <input
                type="range"
                name="proficiency"
                min={0}
                max={100}
                step={5}
                value={form.proficiency}
                onChange={handleChange}
                className="w-full mt-2 accent-emerald-600"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={saving}
              className="bg-gray-900 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-gray-700 transition-colors disabled:opacity-60 flex items-center gap-1.5"
            >
              {editId ? 'Save Changes' : (<><Plus size={14} /> Add Skill</>)}
            </button>
            {editId && (
              <button type="button" onClick={cancelEdit} className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Skills list */}
      {Object.keys(grouped).length === 0 ? (
        <p className="text-center text-gray-400 py-12">No skills yet. Add your first skill above.</p>
      ) : (
        <div className="space-y-6">
          {Object.entries(grouped).map(([category, items]) => (
            <div key={category} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wider mb-3">{category}</h3>
              <div className="space-y-2">
                {items.map((skill) => (
                  <div key={skill.id} className="flex items-center gap-3 group">
                    <GripVertical size={14} className="text-gray-300" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-gray-900">{skill.name}</span>
                        <span className="text-xs text-emerald-700 font-bold">{skill.proficiency}%</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-1.5">
                        <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: `${skill.proficiency}%` }} />
                      </div>
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleEdit(skill)}
                        className="text-xs text-blue-600 hover:text-blue-800 font-medium px-2 py-1 rounded hover:bg-blue-50 transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(skill.id)}
                        className="text-red-400 hover:text-red-600 p-1 rounded hover:bg-red-50 transition-colors"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
