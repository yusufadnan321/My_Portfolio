import { useEffect, useState } from 'react'
import { ExternalLink, Award, Code, Cloud, Palette, Shield, BarChart, Zap } from 'lucide-react'
import { supabase } from '../lib/supabase'
import LoadingSpinner from '../components/LoadingSpinner'

const iconMap = { award: Award, code: Code, cloud: Cloud, palette: Palette, shield: Shield, chart: BarChart, zap: Zap }

function CertIcon({ icon }) {
  const Icon = iconMap[icon] || Award
  return <Icon size={22} />
}

export default function Certifications() {
  const [certifications, setCertifications] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.from('certifications').select('*').order('sort_order').then(({ data }) => {
      if (data) setCertifications(data)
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

  const featured = certifications.filter((c) => c.is_featured)
  const others = certifications.filter((c) => !c.is_featured)

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen transition-colors">
      {/* Header */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest">Credentials</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mt-2 tracking-tight">
            Academic &{' '}
            <span className="text-emerald-700 dark:text-emerald-400">Professional Validation.</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base max-w-xl mt-3">
            A curated list of my professional certifications and technical achievements. Each represents a commitment to continuous learning.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Featured */}
        {featured.length > 0 && (
          <div className="mb-12 sm:mb-14">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
              {/* Big featured card */}
              <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-5 sm:p-6 flex flex-col sm:flex-row gap-5 sm:gap-6 hover:border-emerald-200 dark:hover:border-emerald-700 hover:shadow-md transition-all">
                <div className="flex-shrink-0">
                  {featured[0].image_url ? (
                    <img src={featured[0].image_url} alt={featured[0].title} className="w-full sm:w-44 h-36 object-cover rounded-lg border border-gray-100 dark:border-gray-700" />
                  ) : (
                    <div className="w-full sm:w-44 h-36 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center border border-emerald-100 dark:border-emerald-800">
                      <Award size={36} className="text-emerald-500 dark:text-emerald-400" />
                    </div>
                  )}
                </div>
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-900/30 px-2.5 py-1 rounded-full mb-3">
                    <Award size={11} /> Featured Certification
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">{featured[0].title}</h2>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mb-4 leading-relaxed">{featured[0].description}</p>
                  <div className="flex flex-wrap gap-4 sm:gap-6 text-sm mb-4">
                    <div>
                      <p className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-wider font-semibold">Issuing Body</p>
                      <p className="text-gray-700 dark:text-gray-200 font-medium mt-0.5">{featured[0].issuer}</p>
                    </div>
                    {featured[0].issued_date && (
                      <div>
                        <p className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-wider font-semibold">Issued On</p>
                        <p className="text-gray-700 dark:text-gray-200 font-medium mt-0.5">{featured[0].issued_date}</p>
                      </div>
                    )}
                  </div>
                  {featured[0].verify_url && (
                    <a href={featured[0].verify_url} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 transition-colors">
                      View Credential <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </div>

              {/* Other featured */}
              <div className="flex flex-col gap-4">
                {featured.slice(1).map((cert) => (
                  <div key={cert.id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-4 sm:p-5 hover:border-emerald-200 dark:hover:border-emerald-700 hover:shadow-sm transition-all flex-1">
                    <div className="w-10 h-10 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-100 dark:border-gray-600 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-3">
                      <CertIcon icon={cert.icon} />
                    </div>
                    <h3 className="font-bold text-gray-900 dark:text-white mb-1 text-sm sm:text-base">{cert.title}</h3>
                    <p className="text-gray-400 dark:text-gray-500 text-xs font-medium">{cert.issuer} · {cert.issued_date}</p>
                    {cert.description && <p className="text-gray-500 dark:text-gray-400 text-xs mt-2 leading-relaxed">{cert.description}</p>}
                    {cert.verify_url && (
                      <a href={cert.verify_url} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 mt-3 hover:text-emerald-800 dark:hover:text-emerald-300 transition-colors">
                        Verify Credential <ExternalLink size={11} />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Others grid */}
        {others.length > 0 && (
          <>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-5 sm:mb-6">Technical Accomplishments</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-10">
              {others.map((cert) => (
                <div key={cert.id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-4 sm:p-5 hover:border-emerald-200 dark:hover:border-emerald-700 hover:shadow-sm transition-all">
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 rounded-lg flex items-center justify-center flex-shrink-0 text-emerald-600 dark:text-emerald-400">
                      <CertIcon icon={cert.icon} />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-1">{cert.title}</h3>
                      <p className="text-gray-400 dark:text-gray-500 text-xs font-medium">{cert.issuer}</p>
                      {cert.issued_date && <p className="text-gray-400 dark:text-gray-500 text-xs mt-0.5">{cert.issued_date}</p>}
                      {cert.description && <p className="text-gray-500 dark:text-gray-400 text-xs mt-2 leading-relaxed">{cert.description}</p>}
                      {cert.verify_url && (
                        <a href={cert.verify_url} target="_blank" rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 mt-2 hover:text-emerald-800 dark:hover:text-emerald-300 transition-colors">
                          Verify Credential <ExternalLink size={11} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {certifications.length === 0 && (
          <div className="text-center py-16 sm:py-20 text-gray-400 dark:text-gray-500">
            <Award size={48} className="mx-auto mb-4 opacity-40" />
            <p className="text-lg font-medium">No certifications added yet</p>
            <p className="text-sm mt-1">Add certifications from the admin panel</p>
          </div>
        )}
      </div>
    </div>
  )
}
