import { useEffect, useState } from 'react'
import { NavLink, Routes, Route, useNavigate, Link } from 'react-router-dom'
import {
  LayoutDashboard, User, FolderOpen, Code2, GraduationCap, Award, Mail, LogOut, Menu, Home, Settings, Sun, Moon,
} from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import HeroAdmin from './sections/HeroAdmin'
import AboutAdmin from './sections/AboutAdmin'
import ProjectsAdmin from './sections/ProjectsAdmin'
import SkillsAdmin from './sections/SkillsAdmin'
import EducationAdmin from './sections/EducationAdmin'
import CertificationsAdmin from './sections/CertificationsAdmin'
import ContactAdmin from './sections/ContactAdmin'
import SettingsAdmin from './sections/SettingsAdmin'

const navItems = [
  { label: 'Dashboard', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Hero', to: '/admin/hero', icon: Home },
  { label: 'About', to: '/admin/about', icon: User },
  { label: 'Projects', to: '/admin/projects', icon: FolderOpen },
  { label: 'Skills', to: '/admin/skills', icon: Code2 },
  { label: 'Education', to: '/admin/education', icon: GraduationCap },
  { label: 'Certifications', to: '/admin/certifications', icon: Award },
  { label: 'Contact', to: '/admin/contact', icon: Mail },
  { label: 'Settings', to: '/admin/settings', icon: Settings },
]

function Dashboard() {
  return (
    <div>
      <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">Admin Dashboard</h1>
      <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 sm:mb-8">Manage your portfolio content from here.</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {navItems.slice(1).map((item) => (
          <Link key={item.to} to={item.to}
            className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl p-4 sm:p-5 hover:border-emerald-200 dark:hover:border-emerald-700 hover:shadow-sm transition-all group">
            <item.icon size={20} className="text-emerald-600 dark:text-emerald-400 mb-3" />
            <p className="font-semibold text-gray-900 dark:text-white text-sm group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">{item.label}</p>
            <p className="text-gray-400 dark:text-gray-500 text-xs mt-0.5">Manage {item.label.toLowerCase()}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

function SidebarContent({ onClose }) {
  const { dark, toggle } = useTheme()
  const navigate = useNavigate()

  const handleLogout = () => {
    sessionStorage.removeItem('admin_auth')
    navigate('/admin/login')
  }

  return (
    <aside className="w-56 bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 flex flex-col h-full">
      <div className="p-4 sm:p-5 border-b border-gray-100 dark:border-gray-800">
        <Link to="/" className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">Portfolio</Link>
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">Admin Panel</p>
      </div>
      <nav className="flex-1 p-3 overflow-y-auto">
        <div className="space-y-0.5">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                }`
              }
            >
              <item.icon size={15} />
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>
      <div className="p-3 border-t border-gray-100 dark:border-gray-800 space-y-1">
        <button onClick={toggle}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white transition-colors">
          {dark ? <Sun size={15} /> : <Moon size={15} />}
          {dark ? 'Light Mode' : 'Dark Mode'}
        </button>
        <Link to="/" target="_blank"
          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white transition-colors">
          <Home size={15} />
          View Site
        </Link>
        <button onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
          <LogOut size={15} />
          Logout
        </button>
      </div>
    </aside>
  )
}

export default function AdminLayout() {
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    if (!sessionStorage.getItem('admin_auth')) {
      navigate('/admin/login')
    }
  }, [navigate])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex transition-colors">
      {/* Desktop sidebar */}
      <div className="hidden lg:flex flex-col flex-shrink-0 h-screen sticky top-0">
        <SidebarContent />
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-56 flex flex-col z-50">
            <SidebarContent onClose={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile header */}
        <header className="lg:hidden bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 px-4 h-14 flex items-center gap-3">
          <button onClick={() => setSidebarOpen(true)} className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <Menu size={20} />
          </button>
          <span className="font-bold text-gray-900 dark:text-white text-sm">Admin Panel</span>
        </header>

        <main className="flex-1 p-4 sm:p-6 overflow-auto">
          <Routes>
            <Route index element={<Dashboard />} />
            <Route path="hero" element={<HeroAdmin />} />
            <Route path="about" element={<AboutAdmin />} />
            <Route path="projects/*" element={<ProjectsAdmin />} />
            <Route path="skills" element={<SkillsAdmin />} />
            <Route path="education" element={<EducationAdmin />} />
            <Route path="certifications" element={<CertificationsAdmin />} />
            <Route path="contact" element={<ContactAdmin />} />
            <Route path="settings" element={<SettingsAdmin />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
