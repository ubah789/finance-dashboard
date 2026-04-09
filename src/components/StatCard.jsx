import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { formatCurrency } from '../utils/formatters'

export default function StatCard({ title, amount, change, changeLabel, icon: Icon, accent = 'gold', index = 0 }) {
  const isPositive = change >= 0

  const accentColors = {
    gold: '#f59e0b',
    green: '#34d399',
    blue: '#60a5fa',
    purple: '#a78bfa',
  }
  const color = accentColors[accent] || accentColors.gold

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      className="relative rounded-2xl p-5 overflow-hidden noise"
      style={{
        background: 'var(--surface-raised)',
        border: '1px solid var(--surface-border)',
      }}
    >
      {/* Subtle glow background */}
      <div
        className="absolute inset-0 opacity-5 rounded-2xl"
        style={{ background: `radial-gradient(circle at top right, ${color}, transparent 70%)` }}
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-medium uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
            {title}
          </span>
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: `${color}18`, border: `1px solid ${color}30` }}
          >
            <Icon size={16} style={{ color }} />
          </div>
        </div>

        {/* Amount */}
        <div className="mb-3">
          <p className="num font-bold text-2xl leading-none" style={{ color: 'var(--text-primary)' }}>
            {formatCurrency(amount)}
          </p>
        </div>

        {/* Change indicator */}
        <div className="flex items-center gap-1.5">
          <div
            className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium"
            style={{
              background: isPositive ? 'rgba(52,211,153,0.1)' : 'rgba(248,113,113,0.1)',
              color: isPositive ? '#34d399' : '#f87171',
            }}
          >
            {isPositive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
            {Math.abs(change).toFixed(1)}%
          </div>
          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{changeLabel}</span>
        </div>
      </div>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5"
        style={{ background: `linear-gradient(90deg, ${color}60, transparent)` }}
      />
    </motion.div>
  )
}
