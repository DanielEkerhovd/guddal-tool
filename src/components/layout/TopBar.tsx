import { Menu } from 'lucide-react'

interface TopBarProps {
  onMenuClick: () => void
}

export function TopBar({ onMenuClick }: TopBarProps) {
  return (
    <header className="lg:hidden sticky top-0 z-30 bg-bg-surface border-b border-border px-4 py-3 flex items-center">
      <button
        onClick={onMenuClick}
        className="p-2 -ml-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-surface-hover transition-colors"
        aria-label="Åpne meny"
      >
        <Menu size={22} />
      </button>
      <span className="ml-3 text-lg font-bold text-text-primary">gudtool</span>
    </header>
  )
}
