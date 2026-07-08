import { useEffect, useState } from 'react'
import { Plus, Trash2, Edit2, X, Star, StarOff } from 'lucide-react'
import { supabase } from '../../../lib/supabase'

const emptyForm = {
  title: '', short_description: '', full_description: '', tech_stack: '', live_url: '', github_url: '',
  image_url: '', role: '', is_featured: false,
}

function ProjectForm({ initial, onSave, onCancel, saving }) {
  const [form, setForm] = useState({
    ...emptyForm,
    ...(initial || {}),
    tech_stack: Array.isArray(initial?.tech_stack) ? initial.tech_stack.join(', ') : (initial?.tech_stack || ''),
  })

  const handleChange = (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm((f) => ({ ...f, [e.target.name]: val }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const techArray = form.tech_stack.split(',').map((t) => t.trim()).filter(Boolean)
    onSave({ ...form, tech_stack: techArray })
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-bold text-gray-900">{initial?.id ? 'Edit Project' : 'Add New Project'}</h2>
        <button type="button" onClick={onCancel} className="text-gray-400 hover:text-gray-600">
          <X size={18} />
        </button>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">Project Title *</label>
          <input type="text" name="title" value={form.title} onChange={handleChange} required
            placeholder="My Awesome Project"
            className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">Short Description *</label>
          <input type="text" name="short_description" value={form.short_description} onChange={handleChange} required
            placeholder="A brief one-liner about this project"
            className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">Full Description</label>
          <textarea name="full_description" value={form.full_description} onChange={handleChange} rows={4}
            placeholder="Detailed description of the project..."
            className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Tech Stack (comma-separated)</label>
            <input type="text" name="tech_stack" value={form.tech_stack} onChange={handleChange}
              placeholder="React, Node.js, PostgreSQL"
              className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Role</label>
            <input type="text" name="role" value={form.role} onChange={handleChange}
              placeholder="Full Stack Developer"
              className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Live URL</label>
            <input type="url" name="live_url" value={form.live_url} onChange={handleChange}
              placeholder="https://yourproject.com"
              className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">GitHub URL</label>
            <input type="url" name="github_url" value={form.github_url} onChange={handleChange}
              placeholder="https://github.com/you/project"
              className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent" />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">Cover Image URL</label>
          <input type="url" name="image_url" value={form.image_url} onChange={handleChange}
            placeholder="https://images.pexels.com/..."
            className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent" />
        </div>
        {form.image_url && (
          <img src={form.image_url} alt="Preview" className="h-28 rounded-lg object-cover border border-gray-200" />
        )}
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" name="is_featured" checked={form.is_featured} onChange={handleChange}
            className="w-4 h-4 rounded accent-emerald-600" />
          <span className="text-sm text-gray-700 font-medium">Feature on homepage</span>
        </label>
        <div className="flex items-center gap-3 pt-2">
          <button type="submit" disabled={saving}
            className="bg-gray-900 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-gray-700 transition-colors disabled:opacity-60">
            {saving ? 'Saving...' : (initial?.id ? 'Save Changes' : 'Add Project')}
          </button>
          <button type="button" onClick={onCancel} className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default function ProjectsAdmin() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editProject, setEditProject] = useState(null)
  const [saving, setSaving] = useState(false)

  const fetchProjects = async () => {
    const { data } = await supabase.from('projects').select('*').order('sort_order')
    if (data) setProjects(data)
    setLoading(false)
  }

  useEffect(() => { fetchProjects() }, [])

  const handleSave = async (form) => {
    setSaving(true)
    if (editProject?.id) {
      await supabase.from('projects').update(form).eq('id', editProject.id)
    } else {
      await supabase.from('projects').insert({ ...form, sort_order: projects.length })
    }
    setShowForm(false)
    setEditProject(null)
    await fetchProjects()
    setSaving(false)
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this project? This cannot be undone.')) return
    await supabase.from('projects').delete().eq('id', id)
    setProjects((p) => p.filter((pr) => pr.id !== id))
  }

  const toggleFeatured = async (project) => {
    await supabase.from('projects').update({ is_featured: !project.is_featured }).eq('id', project.id)
    setProjects((p) => p.map((pr) => pr.id === project.id ? { ...pr, is_featured: !pr.is_featured } : pr))
  }

  if (loading) return <div className="text-gray-500 text-sm">Loading...</div>

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Projects</h1>
          <p className="text-gray-500 text-sm">Manage your portfolio projects.</p>
        </div>
        {!showForm && !editProject && (
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-1.5 bg-gray-900 text-white px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-gray-700 transition-colors"
          >
            <Plus size={15} /> Add Project
          </button>
        )}
      </div>

      {(showForm || editProject) && (
        <div className="mb-6">
          <ProjectForm
            initial={editProject}
            onSave={handleSave}
            onCancel={() => { setShowForm(false); setEditProject(null) }}
            saving={saving}
          />
        </div>
      )}

      {projects.length === 0 ? (
        <div className="text-center py-16 text-gray-400 bg-white rounded-xl border border-gray-100">
          <p className="text-lg font-medium">No projects yet</p>
          <p className="text-sm mt-1">Click "Add Project" to get started</p>
        </div>
      ) : (
        <div className="space-y-4">
          {projects.map((project) => (
            <div key={project.id} className="bg-white rounded-xl border border-gray-100 p-4 flex gap-4 hover:border-gray-200 transition-colors">
              {project.image_url && (
                <img
                  src={project.image_url}
                  alt={project.title}
                  className="w-20 h-14 object-cover rounded-lg flex-shrink-0 border border-gray-100"
                />
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm">{project.title}</h3>
                    <p className="text-gray-500 text-xs mt-0.5 line-clamp-2">{project.short_description}</p>
                  </div>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <button
                      onClick={() => toggleFeatured(project)}
                      className={`p-1.5 rounded-md transition-colors ${project.is_featured ? 'text-amber-500 bg-amber-50' : 'text-gray-300 hover:text-amber-400 hover:bg-amber-50'}`}
                      title={project.is_featured ? 'Remove from featured' : 'Add to featured'}
                    >
                      {project.is_featured ? <Star size={15} fill="currentColor" /> : <StarOff size={15} />}
                    </button>
                    <button
                      onClick={() => { setEditProject(project); setShowForm(false) }}
                      className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                    >
                      <Edit2 size={15} />
                    </button>
                    <button
                      onClick={() => handleDelete(project.id)}
                      className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {(project.tech_stack || []).slice(0, 4).map((t) => (
                    <span key={t} className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded">{t}</span>
                  ))}
                  {project.is_featured && (
                    <span className="text-xs bg-amber-50 text-amber-600 border border-amber-200 px-2 py-0.5 rounded font-medium">Featured</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
