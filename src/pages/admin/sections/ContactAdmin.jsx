import { useEffect, useState } from 'react'
import { supabase } from '../../../lib/supabase'

const emptySocial = { label: '', url: '' }

function normalizeSocials(data) {
  const socials = Array.isArray(data?.social_links) ? data.social_links : []

  if (socials.length > 0) {
    return socials.map((social) => ({
      label: social?.label || '',
      url: social?.url || '',
    }))
  }

  const fallbackSocials = [
    { label: 'LinkedIn', url: data?.linkedin_url || '' },
    { label: 'GitHub', url: data?.github_url || '' },
    { label: 'Twitter', url: data?.twitter_url || '' },
  ]

  const filtered = fallbackSocials.filter((social) => social.label || social.url)
  return filtered.length > 0 ? filtered : [{ ...emptySocial }]
}

export default function ContactAdmin() {
  const [form, setForm] = useState({ email: '', location: '' })
  const [socials, setSocials] = useState([{ ...emptySocial }])
  const [id, setId] = useState(null)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.from('contact_info').select('*').maybeSingle().then(({ data }) => {
      if (data) {
        setId(data.id)
        setForm({
          email: data.email || '',
          location: data.location || '',
        })
        setSocials(normalizeSocials(data))
      }
      setLoading(false)
    })
  }, [])

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSocialChange = (index, field, value) => {
    setSocials((current) => current.map((social, socialIndex) => (
      socialIndex === index ? { ...social, [field]: value } : social
    )))
  }

  const addSocial = () => setSocials((current) => [...current, { ...emptySocial }])

  const removeSocial = (index) => {
    setSocials((current) => {
      const next = current.filter((_, socialIndex) => socialIndex !== index)
      return next.length > 0 ? next : [{ ...emptySocial }]
    })
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setSaved(false)
    const cleanedSocials = socials
      .map((social) => ({
        label: social.label.trim(),
        url: social.url.trim(),
      }))
      .filter((social) => social.label || social.url)

    const legacyFieldMap = {
      linkedin: 'linkedin_url',
      github: 'github_url',
      twitter: 'twitter_url',
    }

    const payload = {
      ...form,
      linkedin_url: '',
      github_url: '',
      twitter_url: '',
      social_links: cleanedSocials,
      updated_at: new Date().toISOString(),
    }

    cleanedSocials.forEach((social) => {
      const legacyKey = legacyFieldMap[social.label.toLowerCase()]
      if (legacyKey) {
        payload[legacyKey] = social.url
      }
    })

    if (id) {
      await supabase.from('contact_info').update(payload).eq('id', id)
    } else {
      const { data } = await supabase.from('contact_info').insert(payload).select().maybeSingle()
      if (data) setId(data.id)
    }
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  if (loading) return <div className="text-gray-500 text-sm">Loading...</div>

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-1">Contact Information</h1>
      <p className="text-gray-500 text-sm mb-6">Update your contact details and social links.</p>

      <form onSubmit={handleSave} className="bg-white rounded-xl border border-gray-100 p-6 space-y-5">
        {[
          { label: 'Email Address', name: 'email', placeholder: 'you@email.com', type: 'email' },
          { label: 'Location', name: 'location', placeholder: 'City, Country' },
        ].map((f) => (
          <div key={f.name}>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">{f.label}</label>
            <input
              type={f.type || 'text'}
              name={f.name}
              value={form[f.name]}
              onChange={handleChange}
              placeholder={f.placeholder}
              className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
        ))}

        <div className="pt-1">
          <div className="flex items-center justify-between gap-3 mb-3">
            <div>
              <h2 className="text-sm font-semibold text-gray-700">Social Accounts</h2>
              <p className="text-xs text-gray-500 mt-0.5">Add any social profile you want to show on the Contact page.</p>
            </div>
            <button
              type="button"
              onClick={addSocial}
              className="text-sm font-semibold text-emerald-700 hover:text-emerald-800 transition-colors"
            >
              + Add account
            </button>
          </div>

          <div className="space-y-3">
            {socials.map((social, index) => (
              <div key={`${index}-${social.label || 'social'}`} className="grid grid-cols-1 sm:grid-cols-[1fr,2fr,auto] gap-3 items-end rounded-lg border border-gray-100 p-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Platform name</label>
                  <input
                    type="text"
                    value={social.label}
                    onChange={(e) => handleSocialChange(index, 'label', e.target.value)}
                    placeholder="LinkedIn, GitHub, YouTube..."
                    className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Profile URL</label>
                  <input
                    type="url"
                    value={social.url}
                    onChange={(e) => handleSocialChange(index, 'url', e.target.value)}
                    placeholder="https://..."
                    className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeSocial(index)}
                  className="text-sm font-semibold text-red-500 hover:text-red-700 transition-colors px-2 py-2.5"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={saving}
            className="bg-gray-900 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-gray-700 transition-colors disabled:opacity-60"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
          {saved && <span className="text-emerald-600 text-sm font-medium">Saved successfully!</span>}
        </div>
      </form>
    </div>
  )
}
