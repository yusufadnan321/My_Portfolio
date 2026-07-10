import { useEffect, useState } from 'react'
import { ExternalLink, Award, Code, Cloud, Palette, Shield, BarChart, Zap } from 'lucide-react'
import { supabase } from '../lib/supabase'
import LoadingSpinner from '../components/LoadingSpinner'

const iconMap = { award: Award, code: Code, cloud: Cloud, palette: Palette, shield: Shield, chart: BarChart, zap: Zap }

function CertIcon({ icon }) {
  const Icon = iconMap[icon] || Award
  return <Icon size={22} />
}

function CertificationCard({ cert, featured = false, onOpenImage }) {
  const imageSize = featured
    ? 'w-full h-44 sm:h-48'
    : 'w-full h-44 sm:h-48'

  return (
    <div className="h-full bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-5 sm:p-6 hover:border-emerald-200 dark:hover:border-emerald-700 hover:shadow-md transition-all flex flex-col gap-4">
      <div className="flex-shrink-0">
        {cert.image_url ? (
          <button
            type="button"
            onClick={() => onOpenImage(cert)}
            className={`block rounded-lg border border-gray-100 dark:border-gray-700 overflow-hidden focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-gray-800 ${imageSize}`}
            aria-label={`Open ${cert.title} image`}
          >
            <img src={cert.image_url} alt={cert.title} className="w-full h-full object-cover" />
          </button>
        ) : (
          <div className={`${imageSize} bg-emerald-50 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center border border-emerald-100 dark:border-emerald-800`}>
            <Award size={featured ? 36 : 30} className="text-emerald-500 dark:text-emerald-400" />
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        {featured && (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-900/30 px-2.5 py-1 rounded-full mb-3">
            <Award size={11} /> Featured Certification
          </span>
        )}
          <h2 className="text-xl sm:text-2xl mb-2 font-bold text-gray-900 dark:text-white">
          {cert.title}
        </h2>
          <div className="flex flex-wrap gap-2 sm:gap-3 text-sm mb-3">
            <p className="text-gray-400 dark:text-gray-500 text-xs sm:text-sm font-medium">
              {cert.issuer}{cert.issued_date ? ` · ${cert.issued_date}` : ''}
            </p>
        </div>
        {cert.description && (
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-4">
            {cert.description}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-4">
          {cert.verify_url && (
            <a
              href={cert.verify_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 transition-colors"
            >
              Verify Credential <ExternalLink size={13} />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Certifications() {
  const [certifications, setCertifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(null)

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
        {certifications.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 mb-10 items-stretch">
            {certifications.map((cert) => (
              <CertificationCard
                key={cert.id}
                cert={cert}
                featured={cert.is_featured}
                onOpenImage={(item) => setSelectedImage({ src: item.image_url, alt: item.title })}
              />
            ))}
          </div>
        )}

        {certifications.length === 0 && (
          <div className="text-center py-16 sm:py-20 text-gray-400 dark:text-gray-500">
            <Award size={48} className="mx-auto mb-4 opacity-40" />
            <p className="text-lg font-medium">No certifications added yet</p>
            <p className="text-sm mt-1">Add certifications from the admin panel</p>
          </div>
        )}
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 py-6"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl w-full"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white/90 hover:text-white text-sm font-semibold"
            >
              Close
            </button>
            <div className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="w-full max-h-[80vh] object-contain bg-black"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
