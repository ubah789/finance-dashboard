import { motion } from 'framer-motion'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, Radar
} from 'recharts'
import { formatCurrency } from '../utils/formatters'

const NET_WORTH_DATA = [
  { month: 'Jan', value: 42000 }, { month: 'Feb', value: 44500 },
  { month: 'Mar', value: 43200 }, { month: 'Apr', value: 47800 },
  { month: 'May', value: 51200 }, { month: 'Jun', value: 55800 },
  { month: 'Jul', value: 58900 }, { month: 'Aug', value: 56200 },
  { month: 'Sep', value: 61400 }, { month: 'Oct', value: 63100 },
]

const SPENDING_RADAR = [
  { subject: 'Housing', A: 80 }, { subject: 'Food', A: 55 },
  { subject: 'Transport', A: 40 }, { subject: 'Health', A: 30 },
  { subject: 'Entertainment', A: 60 }, { subject: 'Shopping', A: 45 },
]

const CustomAreaTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl px-4 py-3 shadow-xl"
      style={{ background: 'var(--surface-raised)', border: '1px solid var(--surface-border)' }}>
      <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>{label}</p>
      <p className="num font-bold text-base" style={{ color: '#f59e0b' }}>{formatCurrency(payload[0].value)}</p>
    </div>
  )
}

export default function Analytics({ transactions }) {
  const categoryTotals = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => { acc[t.category] = (acc[t.category] || 0) + t.amount; return acc }, {})

  const topCategories = Object.entries(categoryTotals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)

  const totalExpense = topCategories.reduce((s, [, v]) => s + v, 0)

  return (
    <div className="space-y-6">
      {/* Net Worth trend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-2xl p-5"
        style={{ background: 'var(--surface-raised)', border: '1px solid var(--surface-border)' }}>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-display font-semibold text-base" style={{ color: 'var(--text-primary)' }}>Net Worth Trend</h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>10-month trajectory</p>
          </div>
          <div className="text-right">
            <p className="num font-bold text-lg" style={{ color: '#34d399' }}>+49.8%</p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>YTD growth</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={NET_WORTH_DATA}>
            <defs>
              <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--surface-border)" vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false}
              tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
            <YAxis axisLine={false} tickLine={false}
              tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
              tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<CustomAreaTooltip />} />
            <Area type="monotone" dataKey="value" stroke="#f59e0b" strokeWidth={2}
              fill="url(#goldGrad)" dot={{ fill: '#f59e0b', strokeWidth: 0, r: 3 }}
              activeDot={{ r: 5, fill: '#f59e0b', strokeWidth: 2, stroke: '#fff' }} />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Expense Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="rounded-2xl p-5"
          style={{ background: 'var(--surface-raised)', border: '1px solid var(--surface-border)' }}>
          <h3 className="font-display font-semibold text-base mb-5" style={{ color: 'var(--text-primary)' }}>
            Top Expense Categories
          </h3>
          <div className="space-y-4">
            {topCategories.map(([cat, amt], i) => {
              const pct = totalExpense > 0 ? (amt / totalExpense * 100) : 0
              const colors = ['#f59e0b', '#60a5fa', '#34d399', '#a78bfa', '#fb7185']
              return (
                <div key={cat}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{cat}</span>
                    <div className="flex items-center gap-2">
                      <span className="num text-xs" style={{ color: 'var(--text-muted)' }}>{pct.toFixed(0)}%</span>
                      <span className="num text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                        {formatCurrency(amt)}
                      </span>
                    </div>
                  </div>
                  <div className="h-1.5 rounded-full" style={{ background: 'var(--surface)' }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.8, delay: 0.2 + i * 0.1, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ background: colors[i] }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>

        {/* Spending Radar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="rounded-2xl p-5"
          style={{ background: 'var(--surface-raised)', border: '1px solid var(--surface-border)' }}>
          <h3 className="font-display font-semibold text-base mb-3" style={{ color: 'var(--text-primary)' }}>
            Spending Profile
          </h3>
          <p className="text-xs mb-2" style={{ color: 'var(--text-muted)' }}>% of budget used per category</p>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={SPENDING_RADAR}>
              <PolarGrid stroke="var(--surface-border)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
              <Radar name="Spending" dataKey="A" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.15} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  )
}
