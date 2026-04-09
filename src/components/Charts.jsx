import { motion } from 'framer-motion'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, Sector
} from 'recharts'
import { useState } from 'react'
import { MONTHLY_SPENDING, PORTFOLIO_ALLOCATION, PORTFOLIO_COLORS } from '../data/constants'
import { formatCurrency } from '../utils/formatters'

// Custom tooltip for bar chart
const BarTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl px-4 py-3 text-sm shadow-2xl"
      style={{ background: 'var(--surface-raised)', border: '1px solid var(--surface-border)' }}>
      <p className="font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>{label}</p>
      {payload.map((p, i) => (
        <div key={i} className="flex items-center gap-2 mb-1">
          <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span style={{ color: 'var(--text-secondary)' }}>{p.name}:</span>
          <span className="num font-medium" style={{ color: 'var(--text-primary)' }}>{formatCurrency(p.value)}</span>
        </div>
      ))}
    </div>
  )
}

// Active pie sector
const renderActiveShape = (props) => {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill, payload, value } = props
  return (
    <g>
      <text x={cx} y={cy - 12} textAnchor="middle" fill="var(--text-primary)"
        style={{ fontFamily: 'JetBrains Mono', fontWeight: 700, fontSize: 18 }}>
        {value}%
      </text>
      <text x={cx} y={cy + 12} textAnchor="middle" fill="var(--text-secondary)"
        style={{ fontSize: 12 }}>
        {payload.name}
      </text>
      <text x={cx} y={cy + 30} textAnchor="middle" fill="#f59e0b"
        style={{ fontFamily: 'JetBrains Mono', fontSize: 11 }}>
        {formatCurrency(payload.amount)}
      </text>
      <Sector cx={cx} cy={cy} innerRadius={innerRadius} outerRadius={outerRadius + 8}
        startAngle={startAngle} endAngle={endAngle} fill={fill} />
      <Sector cx={cx} cy={cy} innerRadius={outerRadius + 12} outerRadius={outerRadius + 14}
        startAngle={startAngle} endAngle={endAngle} fill={fill} />
    </g>
  )
}

export function SpendingBarChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="rounded-2xl p-5"
      style={{ background: 'var(--surface-raised)', border: '1px solid var(--surface-border)' }}
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-display font-semibold text-base" style={{ color: 'var(--text-primary)' }}>
            Income vs. Spending
          </h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Monthly overview · 2024</p>
        </div>
        <div className="flex items-center gap-4 text-xs" style={{ color: 'var(--text-muted)' }}>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm inline-block" style={{ background: '#f59e0b' }} />
            Income
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm inline-block" style={{ background: '#60a5fa' }} />
            Expense
          </span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={MONTHLY_SPENDING} barGap={4} barCategoryGap="30%">
          <CartesianGrid strokeDasharray="3 3" stroke="var(--surface-border)" vertical={false} />
          <XAxis dataKey="month" axisLine={false} tickLine={false}
            tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
          <YAxis axisLine={false} tickLine={false}
            tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
            tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
          <Tooltip content={<BarTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
          <Bar dataKey="income" name="Income" fill="#f59e0b" radius={[4, 4, 0, 0]} />
          <Bar dataKey="expense" name="Expense" fill="#60a5fa" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  )
}

export function AssetPieChart() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="rounded-2xl p-5"
      style={{ background: 'var(--surface-raised)', border: '1px solid var(--surface-border)' }}
    >
      <div className="mb-4">
        <h3 className="font-display font-semibold text-base" style={{ color: 'var(--text-primary)' }}>
          Asset Allocation
        </h3>
        <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Portfolio distribution</p>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            activeIndex={activeIndex}
            activeShape={renderActiveShape}
            data={PORTFOLIO_ALLOCATION}
            cx="50%" cy="50%"
            innerRadius={70} outerRadius={90}
            dataKey="value"
            onMouseEnter={(_, i) => setActiveIndex(i)}
          >
            {PORTFOLIO_ALLOCATION.map((_, i) => (
              <Cell key={i} fill={PORTFOLIO_COLORS[i]} strokeWidth={0} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-2 mt-2">
        {PORTFOLIO_ALLOCATION.map((item, i) => (
          <button
            key={item.name}
            onClick={() => setActiveIndex(i)}
            className="flex items-center gap-2 px-2 py-1.5 rounded-lg transition-colors duration-150"
            style={{
              background: activeIndex === i ? `${PORTFOLIO_COLORS[i]}15` : 'transparent',
              border: `1px solid ${activeIndex === i ? PORTFOLIO_COLORS[i] + '40' : 'transparent'}`,
            }}
          >
            <div className="w-2 h-2 rounded-full shrink-0" style={{ background: PORTFOLIO_COLORS[i] }} />
            <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>{item.name}</span>
            <span className="text-xs num ml-auto" style={{ color: 'var(--text-muted)' }}>{item.value}%</span>
          </button>
        ))}
      </div>
    </motion.div>
  )
}
