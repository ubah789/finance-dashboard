import { useState, useEffect, useCallback } from 'react'
import { DEFAULT_TRANSACTIONS } from '../data/constants'

const STORAGE_KEY = 'aurum_transactions'

export function useTransactions() {
  const [transactions, setTransactions] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : DEFAULT_TRANSACTIONS
    } catch {
      return DEFAULT_TRANSACTIONS
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
  }, [transactions])

  const addTransaction = useCallback((tx) => {
    const newTx = { ...tx, id: Date.now().toString(), date: tx.date || new Date().toISOString().split('T')[0] }
    setTransactions(prev => [newTx, ...prev])
  }, [])

  const deleteTransaction = useCallback((id) => {
    setTransactions(prev => prev.filter(t => t.id !== id))
  }, [])

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
  const balance = totalIncome - totalExpense

  // Monthly savings (last full month data)
  const currentMonth = new Date().getMonth()
  const monthlyIncome = transactions
    .filter(t => t.type === 'income' && new Date(t.date).getMonth() === currentMonth - 1)
    .reduce((s, t) => s + t.amount, 0)
  const monthlyExpense = transactions
    .filter(t => t.type === 'expense' && new Date(t.date).getMonth() === currentMonth - 1)
    .reduce((s, t) => s + t.amount, 0)
  const monthlySavings = monthlyIncome - monthlyExpense

  return {
    transactions,
    addTransaction,
    deleteTransaction,
    totalIncome,
    totalExpense,
    balance,
    monthlySavings,
  }
}
