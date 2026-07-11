import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, Download, ExternalLink, Mail, ChevronRight, Code2, GraduationCap, Award,
} from 'lucide-react'
import { supabase } from '../lib/supabase'
import LoadingSpinner from '../components/LoadingSpinner'

function HeroSection({ hero, contact }) {
  return (
    <section className="min-h-[calc(100vh-4rem)] flex items-center bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Text */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
          { /* <span className="inline-block text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest mb-4 bg-emerald-50 dark:bg-emerald-900/30 px-3 py-1 rounded-full">
              Available for opportunities
            </span> */ }
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight mb-4 tracking-tight">
              Hi, I'm{' '}
              <span className="text-emerald-700 dark:text-emerald-400">
                {hero?.name || 'Your Name'}
              </span>
            </h1>
            <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400 leading-relaxed mb-3 font-medium">
              {hero?.title }
            </p>
            <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
              {hero?.bio || ''}
            </p>
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              {hero?.cv_url ? (
                <a
                  href={hero.cv_url}
                  download
                  className="flex items-center gap-2 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 px-5 py-3 rounded-lg text-sm font-semibold hover:bg-gray-700 dark:hover:bg-white transition-colors"
                >
                  <Download size={16} />
                  Download CV
                </a>
              ) : null}
              <Link
                to="/projects"
                className="flex items-center gap-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-5 py-3 rounded-lg text-sm font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-gray-400 dark:hover:border-gray-500 transition-colors"
              >
                View Projects
                <ArrowRight size={16} />
              </Link>
            </div>
            {/* Social links */}
            <div className="flex items-center gap-3 mt-8 justify-center lg:justify-start flex-wrap">
              {contact?.email && (
                <a href={`mailto:${contact.email}`} className="text-xs font-semibold text-gray-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors border border-gray-200 dark:border-gray-700 px-3 py-1.5 rounded-full flex items-center gap-1.5">
                  <Mail size={13} />
                  Email
                </a>
              )}
              {contact?.linkedin_url && (
                <a href={contact.linkedin_url} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-gray-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors border border-gray-200 dark:border-gray-700 px-3 py-1.5 rounded-full">
                  LinkedIn
                </a>
              )}
              {contact?.github_url && (
                <a href={contact.github_url} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-gray-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors border border-gray-200 dark:border-gray-700 px-3 py-1.5 rounded-full">
                  GitHub
                </a>
              )}
              {contact?.twitter_url && (
                <a href={contact.twitter_url} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-gray-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors border border-gray-200 dark:border-gray-700 px-3 py-1.5 rounded-full">
                  Twitter
                </a>
              )}
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl -rotate-3 opacity-60" />
              <img
                src={hero?.image_url || 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600'}
                alt={hero?.name || 'Profile'}
                className="relative w-56 h-72 sm:w-72 sm:h-88 md:w-80 md:h-96 object-cover rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function SectionHeader({ label, title, description, linkTo, linkLabel }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-3">
      <div>
        <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest">{label}</span>
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mt-1">{title}</h2>
        {description && <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm max-w-xl">{description}</p>}
      </div>
      {linkTo && (
        <Link
          to={linkTo}
          className="flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 whitespace-nowrap transition-colors self-start sm:self-auto"
        >
          {linkLabel || 'See more'}
          <ChevronRight size={16} />
        </Link>
      )}
    </div>
  )
}

function ProjectsSection({ projects }) {
  return (
    <section className="py-16 sm:py-20 bg-gray-50 dark:bg-gray-950 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader label="Work" title="Featured Projects" description="A curated selection of my most impactful work." linkTo="/projects" linkLabel="See all projects" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {projects.map((project) => (
            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              className="group bg-white dark:bg-gray-800 rounded-xl overflow-hidden border border-gray-100 dark:border-gray-700 hover:border-emerald-200 dark:hover:border-emerald-700 hover:shadow-lg dark:hover:shadow-black/30 transition-all duration-300"
            >
              {project.image_url && (
                <div className="aspect-video overflow-hidden bg-gray-100 dark:bg-gray-700">
                  <img src={project.image_url} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              )}
              <div className="p-4 sm:p-5">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.tech_stack?.slice(0, 3).map((tech) => (
                    <span key={tech} className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-0.5 rounded font-medium">{tech}</span>
                  ))}
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white text-base sm:text-lg mb-2 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">{project.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed line-clamp-2">{project.short_description}</p>
                <div className="flex items-center gap-1.5 mt-4 text-emerald-700 dark:text-emerald-400 text-sm font-semibold">
                  View details <ArrowRight size={14} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function SkillsSection({ skills }) {
  const grouped = skills.reduce((acc, s) => {
    if (!acc[s.category]) acc[s.category] = []
    acc[s.category].push(s)
    return acc
  }, {})

  return (
    <section className="py-16 sm:py-20 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader label="Expertise" title="Skills & Technologies" description="The tools and technologies I work with." linkTo="/skills" linkLabel="See all skills" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Object.entries(grouped).slice(0, 3).map(([category, items]) => (
            <div key={category} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-5 sm:p-6 border border-gray-100 dark:border-gray-700">
              <div className="flex items-center gap-2 mb-4">
                <Code2 size={18} className="text-emerald-600 dark:text-emerald-400" />
                <h3 className="font-bold text-gray-900 dark:text-white">{category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span key={skill.id} className="text-sm bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full font-medium">
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function EducationSection({ education }) {
  return (
    <section className="py-16 sm:py-20 bg-gray-50 dark:bg-gray-950 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader label="Academic" title="Education" description="My academic background and qualifications." linkTo="/education" linkLabel="See full education" />
        <div className="space-y-4">
          {education.map((edu) => (
            <div key={edu.id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-4 sm:p-6 flex flex-col sm:flex-row gap-4 sm:gap-5 hover:border-emerald-200 dark:hover:border-emerald-700 hover:shadow-sm transition-all">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                  <GraduationCap size={22} className="text-emerald-600 dark:text-emerald-400" />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white text-base sm:text-lg">{edu.degree}</h3>
                    <p className="text-emerald-700 dark:text-emerald-400 font-medium text-sm">{edu.institution}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {edu.badge && (
                      <span className="text-xs bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 rounded-full font-semibold">{edu.badge}</span>
                    )}
                    <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">{edu.period}</span>
                  </div>
                </div>
                {edu.coursework?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {edu.coursework.slice(0, 4).map((c) => (
                      <span key={c} className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-0.5 rounded font-medium">{c}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CertificationsSection({ certifications }) {
  return (
    <section className="py-16 sm:py-20 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader label="Credentials" title="Certifications" description="Professional certifications and achievements." linkTo="/certifications" linkLabel="See all certifications" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {certifications.map((cert) => (
            <div key={cert.id} className="bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl p-4 sm:p-5 hover:border-emerald-200 dark:hover:border-emerald-700 hover:shadow-sm transition-all">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-11 h-11 bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-100 dark:border-emerald-800 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award size={18} className="text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-1">{cert.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-xs font-medium">{cert.issuer}</p>
                  {cert.issued_date && <p className="text-gray-400 dark:text-gray-500 text-xs mt-0.5">{cert.issued_date}</p>}
                  {cert.description && <p className="text-gray-500 dark:text-gray-400 text-xs mt-2 leading-relaxed line-clamp-2">{cert.description}</p>}
                  {cert.verify_url && (
                    <a href={cert.verify_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 text-xs font-semibold mt-2 hover:text-emerald-800 dark:hover:text-emerald-300 transition-colors">
                      Verify Credential <ExternalLink size={11} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactCTA({ contact }) {
  return (
    <section className="py-20 sm:py-24 bg-gray-900 dark:bg-black transition-colors">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Let's work together</h2>
        <p className="text-gray-400 text-base sm:text-lg mb-8">
          I'm currently open to new opportunities. Whether you have a project in mind or just want to connect, I'd love to hear from you.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {contact?.email && (
            <a href={`mailto:${contact.email}`} className="flex items-center justify-center gap-2 bg-emerald-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-emerald-700 transition-colors text-sm sm:text-base">
              <Mail size={18} />
              Get in Touch
            </a>
          )}
          <Link to="/contact" className="flex items-center justify-center gap-2 border border-gray-600 text-gray-300 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-gray-800 hover:border-gray-500 transition-colors text-sm sm:text-base">
            Contact Page <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const [hero, setHero] = useState(null)
  const [contact, setContact] = useState(null)
  const [projects, setProjects] = useState([])
  const [skills, setSkills] = useState([])
  const [education, setEducation] = useState([])
  const [certifications, setCertifications] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchAll() {
      const [heroRes, contactRes, projectsRes, skillsRes, eduRes, certRes] = await Promise.all([
        supabase.from('hero').select('*').maybeSingle(),
        supabase.from('contact_info').select('*').maybeSingle(),
        supabase.from('projects').select('*').eq('is_featured', true).order('sort_order'),
        supabase.from('skills').select('*').order('sort_order'),
        supabase.from('education').select('*').order('sort_order'),
        supabase.from('certifications').select('*').order('sort_order'),
      ])
      if (heroRes.data) setHero(heroRes.data)
      if (contactRes.data) setContact(contactRes.data)
      if (projectsRes.data) setProjects(projectsRes.data)
      if (skillsRes.data) setSkills(skillsRes.data)
      if (eduRes.data) setEducation(eduRes.data)
      if (certRes.data) setCertifications(certRes.data)
      setLoading(false)
    }
    fetchAll()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900">
        <LoadingSpinner />
      </div>
    )
  }

  return (
    <>
      <HeroSection hero={hero} contact={contact} />
      {projects.length > 0 && <ProjectsSection projects={projects.slice(0, 3)} />}
      {skills.length > 0 && <SkillsSection skills={skills} />}
      {education.length > 0 && <EducationSection education={education.slice(0, 1)} />}
      {certifications.length > 0 && <CertificationsSection certifications={certifications.slice(0, 3)} />}
      <ContactCTA contact={contact} />
    </>
  )
}
