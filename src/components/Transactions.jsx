import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2, Search, Filter, ArrowUpRight, ArrowDownRight, X } from 'lucide-react'
import { CATEGORIES, CATEGORY_ICONS } from '../data/constants'
import { formatCurrency, formatDate } from '../utils/formatters'

// Add Transaction Modal
function AddModal({ onClose, onAdd }) {
  const [form, setForm] = useState({ type: 'expense', category: 'Food', amount: '', description: '', date: new Date().toISOString().split('T')[0] })
  const [error, setError] = useState('')

  const handleSubmit = () => {
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0) {
      setError('Please enter a valid amount.')
      return
    }
    if (!form.description.trim()) {
      setError('Please enter a description.')
      return
    }
    onAdd({ ...form, amount: Number(form.amount) })
    onClose()
  }

  const cats = CATEGORIES[form.type]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.92, y: 20 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="w-full max-w-md rounded-2xl p-6 shadow-2xl"
        style={{ background: 'var(--surface-raised)', border: '1px solid var(--surface-border)' }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-display font-semibold text-lg" style={{ color: 'var(--text-primary)' }}>
            New Transaction
          </h3>
          <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: 'var(--surface)', color: 'var(--text-muted)' }}>
            <X size={16} />
          </button>
        </div>

        {/* Type toggle */}
        <div className="flex rounded-xl overflow-hidden mb-5"
          style={{ background: 'var(--surface)', border: '1px solid var(--surface-border)' }}>
          {['income', 'expense'].map(type => (
            <button key={type} onClick={() => setForm(f => ({ ...f, type, category: CATEGORIES[type][0] }))}
              className="flex-1 py-2.5 text-sm font-medium capitalize transition-all duration-200"
              style={{
                background: form.type === type
                  ? type === 'income' ? 'rgba(52,211,153,0.15)' : 'rgba(248,113,113,0.15)'
                  : 'transparent',
                color: form.type === type
                  ? type === 'income' ? '#34d399' : '#f87171'
                  : 'var(--text-muted)',
              }}>
              {type}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {/* Amount */}
          <div>
            <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>Amount (USD)</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 num font-medium" style={{ color: 'var(--text-muted)' }}>$</span>
              <input type="number" min="0" step="0.01"
                value={form.amount}
                onChange={e => setForm(f => ({ ...f, amount: e.target.value }))}
                placeholder="0.00"
                className="w-full pl-7 pr-4 py-2.5 rounded-xl text-sm num"
                style={{ background: 'var(--surface)', border: '1px solid var(--surface-border)', color: 'var(--text-primary)' }}
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>Category</label>
            <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
              className="w-full px-3 py-2.5 rounded-xl text-sm"
              style={{ background: 'var(--surface)', border: '1px solid var(--surface-border)', color: 'var(--text-primary)' }}>
              {cats.map(c => <option key={c} value={c}>{CATEGORY_ICONS[c] || '💰'} {c}</option>)}
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>Description</label>
            <input type="text" value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              placeholder="What was this for?"
              className="w-full px-3 py-2.5 rounded-xl text-sm"
              style={{ background: 'var(--surface)', border: '1px solid var(--surface-border)', color: 'var(--text-primary)' }}
            />
          </div>

          {/* Date */}
          <div>
            <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>Date</label>
            <input type="date" value={form.date}
              onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
              className="w-full px-3 py-2.5 rounded-xl text-sm"
              style={{ background: 'var(--surface)', border: '1px solid var(--surface-border)', color: 'var(--text-primary)' }}
            />
          </div>
        </div>

        {error && <p className="mt-3 text-xs text-red-400">{error}</p>}

        <button onClick={handleSubmit}
          className="w-full mt-5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 glow-gold"
          style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)', color: '#fff' }}>
          Add Transaction
        </button>
      </motion.div>
    </motion.div>
  )
}

export default function Transactions({ transactions, addTransaction, deleteTransaction }) {
  const [showModal, setShowModal] = useState(false)
  const [filter, setFilter] = useState('all') // all | income | expense
  const [search, setSearch] = useState('')

  const filtered = transactions.filter(t => {
    const matchesFilter = filter === 'all' || t.type === filter
    const matchesSearch = t.description.toLowerCase().includes(search.toLowerCase()) ||
      t.category.toLowerCase().includes(search.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl overflow-hidden"
      style={{ background: 'var(--surface-raised)', border: '1px solid var(--surface-border)' }}
    >
      {/* Header */}
      <div className="flex flex-wrap items-center gap-3 p-5"
        style={{ borderBottom: '1px solid var(--surface-border)' }}>
        <div>
          <h3 className="font-display font-semibold text-base" style={{ color: 'var(--text-primary)' }}>
            Transactions
          </h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{filtered.length} records</p>
        </div>

        <div className="flex items-center gap-2 ml-auto flex-wrap">
          {/* Search */}
          <div className="relative">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
            <input type="text" placeholder="Search..." value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-8 pr-3 py-2 rounded-lg text-xs w-36"
              style={{ background: 'var(--surface)', border: '1px solid var(--surface-border)', color: 'var(--text-primary)' }}
            />
          </div>

          {/* Filter */}
          <div className="flex rounded-lg overflow-hidden"
            style={{ background: 'var(--surface)', border: '1px solid var(--surface-border)' }}>
            {['all', 'income', 'expense'].map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className="px-3 py-2 text-xs capitalize transition-all duration-200"
                style={{
                  background: filter === f ? 'rgba(245,158,11,0.15)' : 'transparent',
                  color: filter === f ? '#f59e0b' : 'var(--text-muted)',
                }}>
                {f}
              </button>
            ))}
          </div>

          {/* Add button */}
          <motion.button onClick={() => setShowModal(true)}
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold glow-gold"
            style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)', color: '#fff' }}>
            <Plus size={13} />
            Add New
          </motion.button>
        </div>
      </div>

      {/* Transaction List */}
      <div className="max-h-[420px] overflow-y-auto">
        <AnimatePresence mode="popLayout">
          {filtered.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-12 text-center">
              <p className="text-2xl mb-2">🔍</p>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No transactions found</p>
            </motion.div>
          ) : (
            filtered.map((tx, i) => (
              <motion.div
                key={tx.id}
                layout
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16, height: 0, marginBottom: 0 }}
                transition={{ duration: 0.25, delay: i * 0.02 }}
                className="flex items-center gap-4 px-5 py-3.5 group transition-colors duration-150"
                style={{
                  borderBottom: '1px solid var(--surface-border)',
                  background: 'transparent',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                {/* Icon */}
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-base shrink-0"
                  style={{ background: tx.type === 'income' ? 'rgba(52,211,153,0.1)' : 'rgba(248,113,113,0.1)' }}>
                  {CATEGORY_ICONS[tx.category] || '💰'}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>
                    {tx.description}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    {tx.category} · {formatDate(tx.date)}
                  </p>
                </div>

                {/* Amount */}
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="flex items-center gap-1">
                      {tx.type === 'income'
                        ? <ArrowUpRight size={13} className="positive" />
                        : <ArrowDownRight size={13} className="negative" />
                      }
                      <span className={`num font-semibold text-sm ${tx.type === 'income' ? 'positive' : 'negative'}`}>
                        {formatCurrency(tx.amount)}
                      </span>
                    </div>
                    <span className="text-xs capitalize" style={{ color: 'var(--text-muted)' }}>{tx.type}</span>
                  </div>

                  {/* Delete */}
                  <motion.button
                    onClick={() => deleteTransaction(tx.id)}
                    whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                    className="w-7 h-7 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                    style={{ background: 'rgba(248,113,113,0.1)', color: '#f87171' }}>
                    <Trash2 size={12} />
                  </motion.button>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && <AddModal onClose={() => setShowModal(false)} onAdd={addTransaction} />}
      </AnimatePresence>
    </motion.div>
  )
}
