import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, ArrowLeftRight, PieChart, TrendingUp,
  ChevronLeft, ChevronRight, Coins, Sun, Moon, LogOut
} from 'lucide-react'

const ICON_MAP = { LayoutDashboard, ArrowLeftRight, PieChart, TrendingUp }

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
  { id: 'transactions', label: 'Transactions', icon: 'ArrowLeftRight' },
  { id: 'portfolio', label: 'Portfolio', icon: 'PieChart' },
  { id: 'analytics', label: 'Analytics', icon: 'TrendingUp' },
]

export default function Sidebar({ activeView, setActiveView, collapsed, setCollapsed, isDark, toggleTheme }) {
  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="relative flex flex-col h-screen shrink-0 overflow-hidden"
      style={{ background: 'var(--surface)', borderRight: '1px solid var(--surface-border)' }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 mb-2">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 glow-gold"
          style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}>
          <Coins size={18} className="text-white" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <p className="font-display font-bold text-lg leading-none gold-text">Aurum</p>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Finance Suite</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = ICON_MAP[item.icon]
          const isActive = activeView === item.id
          return (
            <motion.button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.97 }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative ${
                isActive ? 'glow-gold' : ''
              }`}
              style={{
                background: isActive
                  ? 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(245,158,11,0.05))'
                  : 'transparent',
                border: isActive ? '1px solid rgba(245,158,11,0.25)' : '1px solid transparent',
              }}
            >
              <Icon
                size={18}
                className="shrink-0"
                style={{ color: isActive ? '#f59e0b' : 'var(--text-muted)' }}
              />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.15 }}
                    className="text-sm font-medium whitespace-nowrap"
                    style={{ color: isActive ? '#f59e0b' : 'var(--text-secondary)' }}
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute right-2 w-1.5 h-1.5 rounded-full"
                  style={{ background: '#f59e0b' }}
                />
              )}
            </motion.button>
          )
        })}
      </nav>

      {/* Bottom controls */}
      <div className="px-2 py-4 space-y-1" style={{ borderTop: '1px solid var(--surface-border)' }}>
        <motion.button
          onClick={toggleTheme}
          whileTap={{ scale: 0.95 }}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors duration-200"
          style={{ color: 'var(--text-muted)' }}
        >
          {isDark
            ? <Sun size={18} className="shrink-0" />
            : <Moon size={18} className="shrink-0" />
          }
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="text-sm font-medium whitespace-nowrap"
              >
                {isDark ? 'Light Mode' : 'Dark Mode'}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Collapse toggle */}
      <motion.button
        onClick={() => setCollapsed(c => !c)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="absolute -right-3 top-8 w-6 h-6 rounded-full flex items-center justify-center z-10"
        style={{ background: 'var(--surface-raised)', border: '1px solid var(--surface-border)', color: 'var(--text-muted)' }}
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </motion.button>
    </motion.aside>
  )
}
