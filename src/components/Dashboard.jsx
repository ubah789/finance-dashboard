import { motion } from 'framer-motion'
import { Wallet, TrendingUp, PiggyBank, BarChart2 } from 'lucide-react'
import StatCard from './StatCard'
import { SpendingBarChart, AssetPieChart } from './Charts'
import Transactions from './Transactions'

export default function Dashboard({ transactions, addTransaction, deleteTransaction, totalIncome, totalExpense, balance, monthlySavings }) {
  const investmentGrowth = 63000 // static demo value

  const stats = [
    {
      title: 'Total Balance',
      amount: balance,
      change: 8.2,
      changeLabel: 'vs last month',
      icon: Wallet,
      accent: 'gold',
    },
    {
      title: 'Total Income',
      amount: totalIncome,
      change: 12.5,
      changeLabel: 'vs last month',
      icon: TrendingUp,
      accent: 'green',
    },
    {
      title: 'Monthly Savings',
      amount: monthlySavings,
      change: monthlySavings > 0 ? 5.3 : -3.1,
      changeLabel: 'savings rate',
      icon: PiggyBank,
      accent: 'blue',
    },
    {
      title: 'Investment Growth',
      amount: investmentGrowth,
      change: 24.7,
      changeLabel: 'all-time return',
      icon: BarChart2,
      accent: 'purple',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <StatCard key={s.title} {...s} index={i} />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <SpendingBarChart />
        </div>
        <AssetPieChart />
      </div>

      {/* Recent Transactions */}
      <Transactions
        transactions={transactions.slice(0, 10)}
        addTransaction={addTransaction}
        deleteTransaction={deleteTransaction}
      />
    </div>
  )
}
