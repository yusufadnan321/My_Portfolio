import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import LoadingSpinner from '../components/LoadingSpinner'

export default function About() {
  const [about, setAbout] = useState(null)
  const [hero, setHero] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showFullBio, setShowFullBio] = useState(false)

  useEffect(() => {
    async function fetchData() {
      const [aboutRes, heroRes] = await Promise.all([
        supabase.from('about').select('*').maybeSingle(),
        supabase.from('hero').select('*').maybeSingle(),
      ])
      if (aboutRes.data) setAbout(aboutRes.data)
      if (heroRes.data) setHero(heroRes.data)
      setLoading(false)
    }
    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900">
        <LoadingSpinner />
      </div>
    )
  }

  const journey = Array.isArray(about?.journey) ? about.journey : []
  const bio = about?.bio?.trim() || ''
  const bioPreview = getBioPreview(bio)
  const canToggleBio = bio.length > bioPreview.length

  return (
    <div className="bg-white dark:bg-gray-900 transition-colors">
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Image */}
          <div className="flex justify-center lg:justify-start">
            {hero?.image_url ? (
              <img
                src={hero.image_url}
                alt={hero?.name}
                className="w-56 sm:w-64 lg:w-72 h-64 sm:h-72 lg:h-80 object-cover rounded-2xl shadow-lg"
              />
            ) : (
              <div className="w-72 h-80 bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center text-gray-400 dark:text-gray-500 text-6xl font-bold">
                {hero?.name?.charAt(0) || 'A'}
              </div>
            )}
          </div>
          {/* Text */}
          <div className="text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight mb-4 tracking-tight">
              {about?.headline || 'Building Digital Experiences.'}
            </h1>
            {bio && (
              <>
                <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm sm:text-base whitespace-pre-line">
                  {showFullBio || !canToggleBio ? bio : `${bioPreview}...`}
                </p>
                {canToggleBio && (
                  <button
                    type="button"
                    onClick={() => setShowFullBio((current) => !current)}
                    className="mt-4 inline-flex items-center text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
                  >
                    {showFullBio ? 'Show less' : 'See more'}
                  </button>
                )}
              </>
            )}

            {/* Stats */}
          {/*  <div className="grid grid-cols-4 gap-3 sm:gap-4 mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-gray-100 dark:border-gray-800">
              {[
                { value: `${about?.years_exp || 0}+`, label: 'Years Exp.' },
                { value: about?.projects_count || 0, label: 'Projects' },
                { value: about?.awards_count || 0, label: 'Awards' },
                { value: about?.clients_count || 0, label: 'Clients' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                  <div className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-wider mt-1 font-medium">{stat.label}</div>
                </div>
              ))}
            </div> */}
          </div>
        </div>
      </section>

      {/* Professional Journey */}
      {journey.length > 0 && (
        <section className="bg-gray-50 dark:bg-gray-950 py-16 sm:py-20 transition-colors">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Professional Journey</h2>
              <p className="text-gray-400 dark:text-gray-500 text-sm">A track record of shipping impactful products.</p>
            </div>
            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-px bg-gray-200 dark:bg-gray-700 hidden md:block" />
              <div className="space-y-6 sm:space-y-8">
                {journey.map((item, idx) => (
                  <div key={idx} className="relative flex gap-6 sm:gap-8">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white dark:bg-gray-800 border-2 border-emerald-500 dark:border-emerald-600 flex items-center justify-center text-emerald-600 dark:text-emerald-400 font-bold text-sm z-10 hidden md:flex">
                      {idx + 1}
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-5 sm:p-6 flex-1 hover:border-emerald-200 dark:hover:border-emerald-700 transition-colors">
                      <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">{item.period}</span>
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mt-1">{item.title}</h3>
                      <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">
                        {item.company}{item.location ? ` · ${item.location}` : ''}
                      </p>
                      {item.description && (
                        <p className="text-gray-500 dark:text-gray-400 text-sm mt-3 leading-relaxed">{item.description}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Philosophy Quote */}
      {about?.philosophy_quote && (
        <section className="bg-gray-900 dark:bg-black py-16 sm:py-20 transition-colors">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <blockquote className="text-xl sm:text-2xl md:text-3xl font-bold text-white leading-relaxed italic">
              {about.philosophy_quote}
            </blockquote>
            <div className="mt-6 w-12 h-0.5 bg-emerald-500 mx-auto" />
          </div>
        </section>
      )}
    </div>
  )
}

function getBioPreview(text) {
  if (!text) return ''

  const midpoint = Math.floor(text.length / 2)
  const preview = text.slice(0, midpoint)
  const lastSpaceIndex = preview.lastIndexOf(' ')

  if (lastSpaceIndex > 40) {
    return preview.slice(0, lastSpaceIndex).trim()
  }

  return preview.trim()
}
