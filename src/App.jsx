import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell, Search, User, Menu, X } from 'lucide-react'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import Transactions from './components/Transactions'
import Portfolio from './components/Portfolio'
import Analytics from './components/Analytics'
import { useTransactions } from './hooks/useTransactions'
import { useTheme } from './hooks/useTheme'
import { formatCurrency } from './utils/formatters'

const PAGE_TITLES = {
  dashboard: { title: 'Dashboard', subtitle: 'Your financial overview' },
  transactions: { title: 'Transactions', subtitle: 'All income & expenses' },
  portfolio: { title: 'Portfolio', subtitle: 'Investment holdings' },
  analytics: { title: 'Analytics', subtitle: 'Trends & insights' },
}

export default function App() {
  const [activeView, setActiveView] = useState('dashboard')
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { isDark, toggleTheme } = useTheme()
  const {
    transactions, addTransaction, deleteTransaction,
    totalIncome, totalExpense, balance, monthlySavings
  } = useTransactions()

  const currentPage = PAGE_TITLES[activeView]

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return (
          <Dashboard
            transactions={transactions}
            addTransaction={addTransaction}
            deleteTransaction={deleteTransaction}
            totalIncome={totalIncome}
            totalExpense={totalExpense}
            balance={balance}
            monthlySavings={monthlySavings}
          />
        )
      case 'transactions':
        return (
          <Transactions
            transactions={transactions}
            addTransaction={addTransaction}
            deleteTransaction={deleteTransaction}
          />
        )
      case 'portfolio':
        return <Portfolio />
      case 'analytics':
        return <Analytics transactions={transactions} />
      default:
        return null
    }
  }

  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{ background: 'var(--navy)' }}
    >
      {/* ── Desktop Sidebar ── */}
      <div className="hidden md:flex">
        <Sidebar
          activeView={activeView}
          setActiveView={(v) => { setActiveView(v); setMobileOpen(false) }}
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          isDark={isDark}
          toggleTheme={toggleTheme}
        />
      </div>

      {/* ── Mobile Sidebar Overlay ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 md:hidden"
              style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
            />
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 bottom-0 z-50 md:hidden"
            >
              <Sidebar
                activeView={activeView}
                setActiveView={(v) => { setActiveView(v); setMobileOpen(false) }}
                collapsed={false}
                setCollapsed={() => {}}
                isDark={isDark}
                toggleTheme={toggleTheme}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Main Content ── */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">

        {/* ── Top Header ── */}
        <header
          className="shrink-0 flex items-center justify-between px-5 py-4 z-10"
          style={{
            background: 'var(--surface)',
            borderBottom: '1px solid var(--surface-border)',
          }}
        >
          {/* Left: hamburger (mobile) + page title */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileOpen(o => !o)}
              className="md:hidden w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'var(--surface-raised)', color: 'var(--text-secondary)' }}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>

            <div>
              <h1 className="font-display font-semibold text-lg leading-tight" style={{ color: 'var(--text-primary)' }}>
                {currentPage.title}
              </h1>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                {currentPage.subtitle}
              </p>
            </div>
          </div>

          {/* Right: balance pill + actions */}
          <div className="flex items-center gap-3">
            {/* Balance pill */}
            <div
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl"
              style={{
                background: 'linear-gradient(135deg, rgba(245,158,11,0.12), rgba(245,158,11,0.06))',
                border: '1px solid rgba(245,158,11,0.25)',
              }}
            >
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Balance</span>
              <span className="num font-bold text-sm gold-text">{formatCurrency(balance)}</span>
            </div>

            {/* Notification bell */}
            <button
              className="w-9 h-9 rounded-xl flex items-center justify-center relative"
              style={{ background: 'var(--surface-raised)', color: 'var(--text-muted)', border: '1px solid var(--surface-border)' }}
            >
              <Bell size={16} />
              <span
                className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full"
                style={{ background: '#f59e0b' }}
              />
            </button>

            {/* Avatar */}
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center font-semibold text-sm"
              style={{
                background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                color: '#fff',
              }}
            >
              Y
            </div>
          </div>
        </header>

        {/* ── Page Content ── */}
        <main className="flex-1 overflow-y-auto p-5 md:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
