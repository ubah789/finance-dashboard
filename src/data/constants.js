// Default seed data for first load
export const DEFAULT_TRANSACTIONS = [
  { id: '1', type: 'income', category: 'Salary', amount: 5500, description: 'Monthly salary', date: '2024-06-01' },
  { id: '2', type: 'expense', category: 'Housing', amount: 1200, description: 'Rent payment', date: '2024-06-02' },
  { id: '3', type: 'expense', category: 'Food', amount: 340, description: 'Groceries & dining', date: '2024-06-05' },
  { id: '4', type: 'income', category: 'Freelance', amount: 1200, description: 'UI design project', date: '2024-06-08' },
  { id: '5', type: 'expense', category: 'Transport', amount: 180, description: 'Fuel & commute', date: '2024-06-10' },
  { id: '6', type: 'expense', category: 'Utilities', amount: 95, description: 'Electric & internet', date: '2024-06-12' },
  { id: '7', type: 'expense', category: 'Entertainment', amount: 120, description: 'Streaming & events', date: '2024-06-15' },
  { id: '8', type: 'income', category: 'Investment', amount: 320, description: 'Dividend payment', date: '2024-06-18' },
  { id: '9', type: 'expense', category: 'Health', amount: 150, description: 'Gym & pharmacy', date: '2024-06-20' },
  { id: '10', type: 'expense', category: 'Shopping', amount: 280, description: 'Clothing & tech', date: '2024-06-22' },
  { id: '11', type: 'income', category: 'Salary', amount: 5500, description: 'Monthly salary', date: '2024-07-01' },
  { id: '12', type: 'expense', category: 'Housing', amount: 1200, description: 'Rent payment', date: '2024-07-02' },
  { id: '13', type: 'expense', category: 'Food', amount: 290, description: 'Groceries', date: '2024-07-06' },
  { id: '14', type: 'expense', category: 'Transport', amount: 160, description: 'Fuel', date: '2024-07-09' },
  { id: '15', type: 'income', category: 'Freelance', amount: 800, description: 'Logo design', date: '2024-07-12' },
  { id: '16', type: 'expense', category: 'Entertainment', amount: 200, description: 'Concert tickets', date: '2024-07-14' },
  { id: '17', type: 'expense', category: 'Health', amount: 80, description: 'Dentist visit', date: '2024-07-18' },
  { id: '18', type: 'expense', category: 'Shopping', amount: 150, description: 'Books & essentials', date: '2024-07-21' },
]

export const MONTHLY_SPENDING = [
  { month: 'Jan', income: 5820, expense: 3200 },
  { month: 'Feb', income: 5500, expense: 2900 },
  { month: 'Mar', income: 6800, expense: 3500 },
  { month: 'Apr', income: 5500, expense: 3100 },
  { month: 'May', income: 7200, expense: 3800 },
  { month: 'Jun', income: 7020, expense: 2365 },
  { month: 'Jul', income: 6300, expense: 2080 },
]

export const PORTFOLIO_ALLOCATION = [
  { name: 'Stocks', value: 45, amount: 28350 },
  { name: 'Real Estate', value: 25, amount: 15750 },
  { name: 'Crypto', value: 15, amount: 9450 },
  { name: 'Bonds', value: 10, amount: 6300 },
  { name: 'Cash', value: 5, amount: 3150 },
]

export const PORTFOLIO_COLORS = ['#f59e0b', '#34d399', '#60a5fa', '#a78bfa', '#fb7185']

export const CATEGORIES = {
  income: ['Salary', 'Freelance', 'Investment', 'Business', 'Gift', 'Other'],
  expense: ['Housing', 'Food', 'Transport', 'Utilities', 'Health', 'Entertainment', 'Shopping', 'Education', 'Other'],
}

export const CATEGORY_ICONS = {
  Salary: '💼',
  Freelance: '💻',
  Investment: '📈',
  Business: '🏢',
  Gift: '🎁',
  Housing: '🏠',
  Food: '🍜',
  Transport: '🚗',
  Utilities: '⚡',
  Health: '💊',
  Entertainment: '🎬',
  Shopping: '🛍️',
  Education: '📚',
  Other: '💰',
}

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
  { id: 'transactions', label: 'Transactions', icon: 'ArrowLeftRight' },
  { id: 'portfolio', label: 'Portfolio', icon: 'PieChart' },
  { id: 'analytics', label: 'Analytics', icon: 'TrendingUp' },
]
