import { NavLink } from 'react-router-dom'
import { LayoutGrid, FileText, Upload, BarChart3, Clock, Settings, LogOut } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { ThemeToggle } from '../ui/ThemeToggle'

const navItems = [
  { label: 'Oversikt', path: '/', icon: LayoutGrid },
  { label: 'Kommisjon', path: '/kommisjon', icon: FileText },
  { label: 'Importer salg', path: '/import-sales', icon: Upload },
  { label: 'Salgsdata', path: '/sales-data', icon: BarChart3 },
  { label: 'Arbeidstimer', path: '/work-hours', icon: Clock },
  { label: 'Ansatte', path: '/employee-settings', icon: Settings },
]

interface SidebarProps {
  open: boolean
  onClose: () => void
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const { user, signOut } = useAuth()

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-bg-surface border-r border-border flex flex-col transition-transform duration-200 lg:translate-x-0 lg:static lg:z-auto ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className="px-6 py-5 border-b border-border">
          <h1 className="text-xl font-bold text-text-primary">gudtool</h1>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-accent-soft text-accent'
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-surface-hover'
                }`
              }
            >
              <item.icon size={20} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Bottom section */}
        <div className="px-4 py-4 border-t border-border space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-text-secondary truncate max-w-[140px]">
              {user?.email}
            </span>
            <ThemeToggle />
          </div>
          <button
            onClick={signOut}
            className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm text-text-secondary hover:text-danger hover:bg-bg-surface-hover transition-colors duration-150"
          >
            <LogOut size={18} />
            Logg ut
          </button>
        </div>
      </aside>
    </>
  )
}
