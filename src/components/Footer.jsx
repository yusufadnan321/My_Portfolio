import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, ExternalLink } from 'lucide-react'
import { supabase } from '../lib/supabase'

export default function Footer() {
  const [contact, setContact] = useState(null)
  const [heroName, setHeroName] = useState('Portfolio')

  useEffect(() => {
    supabase.from('contact_info').select('*').maybeSingle().then(({ data }) => {
      if (data) setContact(data)
    })
    supabase.from('hero').select('name').maybeSingle().then(({ data }) => {
      if (data?.name) setHeroName(data.name)
    })
  }, [])

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <Link to="/" className="text-xl font-bold text-white mb-3 block">
              {heroName}
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              A personal portfolio showcasing projects, skills, and professional journey.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">Quick Links</h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                ['Home', '/'],
                ['About', '/about'],
                ['Projects', '/projects'],
                ['Certifications', '/certifications'],
                ['Education', '/education'],
                ['Contact', '/contact'],
              ].map(([label, to]) => (
                <Link key={to} to={to} className="text-gray-400 hover:text-emerald-400 text-sm transition-colors">
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">Connect</h3>
            <div className="flex flex-col gap-3">
              {contact?.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-2 text-gray-400 hover:text-emerald-400 text-sm transition-colors"
                >
                  <Mail size={16} />
                  {contact.email}
                </a>
              )}
              {contact?.linkedin_url && (
                <a
                  href={contact.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-400 hover:text-emerald-400 text-sm transition-colors"
                >
                  <ExternalLink size={16} />
                  LinkedIn
                </a>
              )}
              {contact?.github_url && (
                <a
                  href={contact.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-400 hover:text-emerald-400 text-sm transition-colors"
                >
                  <ExternalLink size={16} />
                  GitHub
                </a>
              )}
              {contact?.twitter_url && (
                <a
                  href={contact.twitter_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-400 hover:text-emerald-400 text-sm transition-colors"
                >
                  <ExternalLink size={16} />
                  Twitter
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm text-center sm:text-left">
            © {new Date().getFullYear()} Portfolio. All rights reserved.
          </p>
          <Link to="/admin/login" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  )
}
