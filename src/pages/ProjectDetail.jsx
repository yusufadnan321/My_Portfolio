import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ExternalLink, Code } from 'lucide-react'
import { supabase } from '../lib/supabase'
import LoadingSpinner from '../components/LoadingSpinner'

export default function ProjectDetail() {
  const { id } = useParams()
  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    supabase.from('projects').select('*').eq('id', id).maybeSingle().then(({ data }) => {
      if (data) setProject(data)
      else setNotFound(true)
      setLoading(false)
    })
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900">
        <LoadingSpinner />
      </div>
    )
  }

  if (notFound) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-white dark:bg-gray-900 px-6">
        <p className="text-2xl font-bold text-gray-900 dark:text-white">Project not found</p>
        <Link to="/projects" className="text-emerald-700 dark:text-emerald-400 hover:underline font-medium">
          Back to Projects
        </Link>
      </div>
    )
  }

  const results = Array.isArray(project.results) ? project.results : []
  const screenshots = Array.isArray(project.screenshots) ? project.screenshots.filter(Boolean) : []

  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen transition-colors">
      {/* Back nav */}
      <div className="border-b border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 sticky top-16 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3">
          <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors font-medium">
            <ArrowLeft size={15} />
            All Projects
          </Link>
        </div>
      </div>

      {/* Hero image */}
      {project.image_url && (
        <div className="aspect-[21/7] overflow-hidden bg-gray-100 dark:bg-gray-800 max-h-72 sm:max-h-80">
          <img src={project.image_url} alt={project.title} className="w-full h-full object-cover" />
        </div>
      )}

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12">
          {/* Main content */}
          <div className="lg:col-span-2">
            <div className="flex flex-wrap gap-2 mb-4">
              {(project.tech_stack || []).map((tech) => (
                <span key={tech} className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-2.5 py-1 rounded font-medium">{tech}</span>
              ))}
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-3 tracking-tight">{project.title}</h1>
            <p className="text-gray-500 dark:text-gray-400 text-base sm:text-lg mb-8 leading-relaxed">{project.short_description}</p>

            {project.full_description && (
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <span className="w-1 h-5 bg-emerald-500 rounded inline-block" />
                  About This Project
                </h2>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed whitespace-pre-line text-sm sm:text-base">{project.full_description}</p>
              </div>
            )}

            {/* Results */}
            {results.length > 0 && (
              <div className="mt-10">
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-6 text-center">The Results</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                  {results.map((r, i) => (
                    <div key={i} className="text-center bg-gray-50 dark:bg-gray-800 rounded-xl p-3 sm:p-4 border border-gray-100 dark:border-gray-700">
                      <div className="text-xl sm:text-2xl font-extrabold text-emerald-700 dark:text-emerald-400">{r.value}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider mt-1 font-medium">{r.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Screenshots */}
            {screenshots.length > 0 && (
              <div className="mt-10 sm:mt-12">
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-4">Screenshots</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {screenshots.map((url, i) => (
                    <img key={i} src={url} alt={`Screenshot ${i + 1}`} className="rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm w-full" />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl p-5 sm:p-6 lg:sticky lg:top-32">
              <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-4">Project Details</h3>

              {(project.tech_stack || []).length > 0 && (
                <div className="mb-5">
                  <p className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-wider font-semibold mb-2">Tech Stack</p>
                  <div className="flex flex-wrap gap-1.5">
                    {(project.tech_stack || []).map((t) => (
                      <span key={t} className="text-xs bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-2 py-0.5 rounded font-medium">{t}</span>
                    ))}
                  </div>
                </div>
              )}

              {project.role && (
                <div className="mb-5">
                  <p className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-wider font-semibold mb-1">Role</p>
                  <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">{project.role}</p>
                </div>
              )}

              <div className="flex flex-col gap-2 mt-6">
                {project.live_url && (
                  <a href={project.live_url} target="_blank" rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-gray-700 dark:hover:bg-white transition-colors">
                    <ExternalLink size={14} /> View Live Project
                  </a>
                )}
                {project.github_url && (
                  <a href={project.github_url} target="_blank" rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                    <Code size={14} /> GitHub Repository
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gray-900 dark:bg-black py-12 sm:py-16 mt-12 sm:mt-16 transition-colors">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">Interested in similar results?</h2>
          <p className="text-gray-400 text-sm mb-6">I'm currently accepting new projects. Let's build something exceptional together.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/contact" className="bg-emerald-600 text-white px-6 sm:px-8 py-3 rounded-lg text-sm font-semibold hover:bg-emerald-700 transition-colors text-center">
              Start a Conversation
            </Link>
            <Link to="/projects" className="border border-gray-600 text-gray-300 px-6 sm:px-8 py-3 rounded-lg text-sm font-semibold hover:bg-gray-800 transition-colors text-center">
              View All Projects
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
