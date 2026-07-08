import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import LoadingSpinner from '../components/LoadingSpinner'

export default function Skills() {
  const [skills, setSkills] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.from('skills').select('*').order('sort_order').then(({ data }) => {
      if (data) setSkills(data)
      setLoading(false)
    })
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <LoadingSpinner />
      </div>
    )
  }

  const grouped = skills.reduce((acc, s) => {
    if (!acc[s.category]) acc[s.category] = []
    acc[s.category].push(s)
    return acc
  }, {})

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen transition-colors">
      {/* Header */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest">Expertise</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mt-2 mb-3 tracking-tight">
            Skills & Technologies
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base max-w-xl">
            The tools, technologies, and frameworks I use to build great products.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {skills.length === 0 ? (
          <div className="text-center py-16 sm:py-20 text-gray-400 dark:text-gray-500">
            <p className="text-lg font-medium">No skills added yet</p>
            <p className="text-sm mt-1">Add skills from the admin panel</p>
          </div>
        ) : (
          <div className="space-y-10 sm:space-y-12">
            {Object.entries(grouped).map(([category, items]) => (
              <div key={category}>
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-5 sm:mb-6 flex items-center gap-3">
                  <span className="w-6 h-0.5 bg-emerald-500 inline-block" />
                  {category}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  {items.map((skill) => (
                    <div key={skill.id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-4 sm:p-5 hover:border-emerald-200 dark:hover:border-emerald-700 hover:shadow-sm transition-all">
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base">{skill.name}</span>
                        <span className="text-sm text-emerald-700 dark:text-emerald-400 font-bold">{skill.proficiency}%</span>
                      </div>
                      <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-1.5">
                        <div
                          className="bg-emerald-500 dark:bg-emerald-600 h-1.5 rounded-full transition-all duration-700"
                          style={{ width: `${skill.proficiency}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
