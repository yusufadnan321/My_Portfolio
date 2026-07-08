import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { GraduationCap, CheckCircle, ArrowRight } from 'lucide-react'
import { supabase } from '../lib/supabase'
import LoadingSpinner from '../components/LoadingSpinner'

export default function Education() {
  const [education, setEducation] = useState([])
  const [certifications, setCertifications] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      const [eduRes, certRes] = await Promise.all([
        supabase.from('education').select('*').order('sort_order'),
        supabase.from('certifications').select('*').order('sort_order').limit(3),
      ])
      if (eduRes.data) setEducation(eduRes.data)
      if (certRes.data) setCertifications(certRes.data)
      setLoading(false)
    }
    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <LoadingSpinner />
      </div>
    )
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen transition-colors">
      {/* Header */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest">Academic</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mt-2 mb-3 tracking-tight">
            Academic Foundation
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base max-w-2xl">
            A record of rigorous training, theoretical depth, and practical specialization in technology and design.
          </p>
        </div>
      </div>

      {/* Education cards */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="space-y-5 sm:space-y-6">
          {education.map((edu) => {
            const achievements = Array.isArray(edu.achievements) ? edu.achievements : []
            return (
              <div key={edu.id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-5 sm:p-6 hover:border-emerald-200 dark:hover:border-emerald-700 hover:shadow-md transition-all">
                <div className="flex flex-col md:flex-row gap-5 sm:gap-6">
                  {/* Logo */}
                  <div className="flex-shrink-0">
                    {edu.image_url ? (
                      <img src={edu.image_url} alt={edu.institution} className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg border border-gray-100 dark:border-gray-700" />
                    ) : (
                      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 flex items-center justify-center">
                        <GraduationCap size={28} className="text-emerald-600 dark:text-emerald-400" />
                      </div>
                    )}
                    <p className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold text-center mt-2">{edu.period}</p>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-3 flex-wrap">
                      <div>
                        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{edu.institution}</h2>
                        <p className="text-gray-500 dark:text-gray-400 font-medium text-sm sm:text-base">{edu.degree}</p>
                      </div>
                      {edu.badge && (
                        <span className="text-xs bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 px-2.5 py-1 rounded-full font-semibold flex-shrink-0">
                          {edu.badge}
                        </span>
                      )}
                    </div>

                    {edu.coursework?.length > 0 && (
                      <div className="mt-4">
                        <p className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-wider font-semibold mb-2">Key Coursework</p>
                        <div className="flex flex-wrap gap-2">
                          {edu.coursework.map((c) => (
                            <span key={c} className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2.5 py-1 rounded font-medium">{c}</span>
                          ))}
                        </div>
                      </div>
                    )}

                    {achievements.length > 0 && (
                      <div className="mt-4">
                        <p className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-wider font-semibold mb-2">Activities & Achievements</p>
                        <ul className="space-y-1.5">
                          {achievements.map((a, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                              <CheckCircle size={14} className="text-emerald-500 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                              {typeof a === 'string' ? a : a.text}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })}

          {education.length === 0 && (
            <div className="text-center py-16 sm:py-20 text-gray-400 dark:text-gray-500">
              <GraduationCap size={48} className="mx-auto mb-4 opacity-40" />
              <p className="text-lg font-medium">No education added yet</p>
              <p className="text-sm mt-1">Add education from the admin panel</p>
            </div>
          )}
        </div>

        {/* Quote */}
        <div className="bg-gray-900 dark:bg-black rounded-2xl mt-10 sm:mt-12 px-6 sm:px-10 py-10 sm:py-12 text-center transition-colors">
          <p className="text-xl sm:text-2xl font-bold text-white italic">
            "Education is not the learning of facts, but the training of the mind to think."
          </p>
          <p className="text-emerald-400 text-xs uppercase tracking-widest mt-4 font-semibold">Albert Einstein</p>
        </div>

        {/* Continuous Learning */}
        {certifications.length > 0 && (
          <div className="mt-12 sm:mt-14">
            <div className="flex items-end justify-between mb-5 sm:mb-6 gap-3">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Continuous Learning</h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                  Beyond formal education, I actively maintain certifications in emerging technologies.
                </p>
              </div>
              <Link to="/certifications" className="flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 transition-colors whitespace-nowrap flex-shrink-0">
                View Certifications <ArrowRight size={15} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {certifications.map((cert) => (
                <div key={cert.id} className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl p-4 sm:p-5 hover:border-emerald-200 dark:hover:border-emerald-700 transition-colors">
                  <p className="text-xs text-emerald-700 dark:text-emerald-400 uppercase tracking-wider font-semibold mb-1">{cert.issuer}</p>
                  <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-2">{cert.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed">{cert.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
