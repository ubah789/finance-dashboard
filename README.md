#  Aurum — Personal Finance Tracker & Portfolio Dashboard
https://finance-dashboard-seven-ochre-56.vercel.app/
A high-end, professional finance dashboard built with **React (Vite)**, **Tailwind CSS**, **Framer Motion**, and **Recharts**.

---

## Quick Setup (VS Code)

### 1. Prerequisites
Make sure you have Node.js (v18+) installed:
```bash
node --version
```

### 2. Create your project folder & copy files
```bash
mkdir aurum-finance && cd aurum-finance
```
Copy all the provided files into this folder, maintaining the directory structure below.

### 3. Install dependencies
```bash
npm install
```

### 4. Start the dev server
```bash
npm run dev
```

Open **http://localhost:5173** in your browser. 🎉

---

##  Project Structure

```
aurum-finance/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── src/
    ├── main.jsx              # React entry point
    ├── App.jsx               # Root shell — routing, header, sidebar layout
    ├── index.css             # Global styles, CSS variables, dark/light theme
    │
    ├── components/
    │   ├── Sidebar.jsx       # Collapsible nav sidebar with dark mode toggle
    │   ├── Dashboard.jsx     # Main dashboard view (stats + charts + recent transactions)
    │   ├── StatCard.jsx      # Animated summary cards (Balance, Income, Savings, Growth)
    │   ├── Charts.jsx        # Bar chart (Income vs Spending) + Pie chart (Asset Allocation)
    │   ├── Transactions.jsx  # Full CRUD transaction list with search/filter + Add modal
    │   ├── Portfolio.jsx     # Holdings table with live-style allocation bars
    │   └── Analytics.jsx     # Net worth trend, category breakdown, radar chart
    │
    ├── hooks/
    │   ├── useTransactions.js  # LocalStorage persistence + computed totals
    │   └── useTheme.js         # Dark/light mode toggle with localStorage
    │
    ├── data/
    │   └── constants.js        # Sample data, categories, colors, nav config
    │
    └── utils/
        └── formatters.js       # Currency, date, percent formatters
```

---

##  Features

| Feature | Details |
|---|---|
| **4 Views** | Dashboard, Transactions, Portfolio, Analytics |
| **Stat Cards** | Total Balance, Income, Monthly Savings, Investment Growth |
| **Bar Chart** | Monthly Income vs Expense (Recharts) |
| **Pie Chart** | Asset allocation with interactive active sector |
| **Area Chart** | Net worth trend over 10 months |
| **Radar Chart** | Spending profile by category |
| **Transactions** | Add, delete, search, filter by type — persisted to localStorage |
| **Portfolio** | Holdings table with allocation progress bars |
| **Analytics** | Top expense categories with animated bars |
| **Dark / Light Mode** | Toggled from sidebar, saved to localStorage |
| **Collapsible Sidebar** | Icon-only or full label mode |
| **Mobile Responsive** | Hamburger nav overlay on small screens |
| **Framer Motion** | Page transitions, card entrances, modal springs |

---

##  Design System

| Token | Value |
|---|---|
| Primary accent | Gold `#f59e0b` |
| Success | Emerald `#34d399` |
| Danger | Rose `#f87171` |
| Surface (dark) | `#0a1628` |
| Display font | Playfair Display |
| Body font | DM Sans |
| Mono font | JetBrains Mono |

---

##  Build for Production

```bash
npm run build
npm run preview
```

---

## Dependencies

```
react + react-dom       UI framework
vite                    Build tool
tailwindcss             Utility CSS
framer-motion           Animations
recharts                Charts
lucide-react            Icons
```
