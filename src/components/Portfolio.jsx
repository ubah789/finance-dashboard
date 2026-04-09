import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, ExternalLink } from 'lucide-react'
import { PORTFOLIO_ALLOCATION, PORTFOLIO_COLORS } from '../data/constants'
import { formatCurrency } from '../utils/formatters'

const HOLDINGS = [
  { symbol: 'AAPL', name: 'Apple Inc.', shares: 24, price: 213.49, change: 1.82, value: 5123.76, alloc: 18.1 },
  { symbol: 'MSFT', name: 'Microsoft Corp.', shares: 12, price: 446.38, change: 0.93, value: 5356.56, alloc: 18.9 },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', shares: 8, price: 1208.88, change: 3.44, value: 9671.04, alloc: 34.1 },
  { symbol: 'BTC', name: 'Bitcoin', shares: 0.09, price: 65842.11, change: -2.17, value: 5925.79, alloc: 20.9 },
  { symbol: 'VBMFX', name: 'Vanguard Bonds', shares: 210, price: 10.12, change: 0.11, value: 2125.20, alloc: 7.5 },
  { symbol: 'ETH', name: 'Ethereum', shares: 1.4, price: 3524.80, change: -1.23, value: 4934.72, alloc: 17.4 },
]

export default function Portfolio() {
  const totalValue = PORTFOLIO_ALLOCATION.reduce((s, a) => s + a.amount, 0)

  return (
    <div className="space-y-6">
      {/* Summary strip */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Portfolio', value: totalValue, change: 12.4 },
          { label: 'Day Gain', value: 842.30, change: 1.34 },
          { label: 'All-Time Return', value: 9450.20, change: 24.7 },
        ].map((s, i) => (
          <motion.div key={s.label}
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="rounded-2xl p-4"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--surface-border)' }}>
            <p className="text-xs uppercase tracking-widest mb-2" style={{ color: 'var(--text-muted)' }}>{s.label}</p>
            <p className="num font-bold text-xl" style={{ color: 'var(--text-primary)' }}>{formatCurrency(s.value)}</p>
            <div className="flex items-center gap-1 mt-1">
              {s.change >= 0
                ? <TrendingUp size={12} className="positive" />
                : <TrendingDown size={12} className="negative" />
              }
              <span className={`text-xs num font-medium ${s.change >= 0 ? 'positive' : 'negative'}`}>
                {s.change >= 0 ? '+' : ''}{s.change}%
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Holdings table */}
      <motion.div
        initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="rounded-2xl overflow-hidden"
        style={{ background: 'var(--surface-raised)', border: '1px solid var(--surface-border)' }}>

        <div className="flex items-center justify-between px-5 py-4"
          style={{ borderBottom: '1px solid var(--surface-border)' }}>
          <div>
            <h3 className="font-display font-semibold" style={{ color: 'var(--text-primary)' }}>Holdings</h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{HOLDINGS.length} positions</p>
          </div>
          <button className="flex items-center gap-1.5 text-xs" style={{ color: '#f59e0b' }}>
            View All <ExternalLink size={11} />
          </button>
        </div>

        {/* Table header */}
        <div className="grid grid-cols-5 px-5 py-2.5 text-xs uppercase tracking-wider"
          style={{ color: 'var(--text-muted)', borderBottom: '1px solid var(--surface-border)' }}>
          <span>Asset</span>
          <span className="text-right">Price</span>
          <span className="text-right">24h Change</span>
          <span className="text-right">Value</span>
          <span className="text-right">Allocation</span>
        </div>

        {HOLDINGS.map((h, i) => (
          <motion.div key={h.symbol}
            initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35 + i * 0.05, duration: 0.3 }}
            className="grid grid-cols-5 px-5 py-3.5 items-center group transition-colors duration-150"
            style={{ borderBottom: '1px solid var(--surface-border)' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
                style={{ background: `${PORTFOLIO_COLORS[i % PORTFOLIO_COLORS.length]}20`, color: PORTFOLIO_COLORS[i % PORTFOLIO_COLORS.length] }}>
                {h.symbol.slice(0, 2)}
              </div>
              <div>
                <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{h.symbol}</p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{h.shares} units</p>
              </div>
            </div>
            <p className="num text-sm text-right" style={{ color: 'var(--text-primary)' }}>{formatCurrency(h.price)}</p>
            <div className="text-right">
              <span className={`num text-sm font-medium ${h.change >= 0 ? 'positive' : 'negative'}`}>
                {h.change >= 0 ? '+' : ''}{h.change}%
              </span>
            </div>
            <p className="num text-sm font-semibold text-right" style={{ color: 'var(--text-primary)' }}>{formatCurrency(h.value)}</p>
            <div className="flex items-center justify-end gap-2">
              <div className="w-16 h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--surface)' }}>
                <div className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${h.alloc}%`, background: PORTFOLIO_COLORS[i % PORTFOLIO_COLORS.length] }} />
              </div>
              <span className="num text-xs" style={{ color: 'var(--text-muted)' }}>{h.alloc}%</span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
