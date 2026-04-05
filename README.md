# FinanceIQ — Personal Finance Dashboard

A clean, interactive personal finance dashboard built with React. Track income, expenses, and spending patterns at a glance.

---

## Live Preview

> Run locally with the steps below — takes under a minute.

---

## Tech Stack

| Layer       | Choice                          |
|-------------|---------------------------------|
| Framework   | React 18 + Vite                 |
| State       | Context API + useReducer        |
| Charts      | Recharts                        |
| Icons       | Lucide React                    |
| Styling     | Inline styles + CSS (no framework) |
| Fonts       | Sora (UI) · JetBrains Mono (numbers) |
| Persistence | localStorage                    |

---

## Getting Started

```bash
# 1. Clone or unzip the project
cd finance-dashboard

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev

# 4. Open in browser
# http://localhost:5173
```

---

## Project Structure

```
src/
├── context/
│   └── AppContext.jsx          # Global state (useReducer + Context)
│
├── components/
│   ├── layout/
│   │   ├── Sidebar.jsx         # Desktop sidebar + mobile bottom nav
│   │   └── TopBar.jsx          # Sticky top bar with role switcher + theme toggle
│   │
│   ├── dashboard/
│   │   ├── SummaryCards.jsx    # Balance / income / expense summary cards
│   │   ├── BalanceTrend.jsx    # 6-month area chart (income vs expense)
│   │   ├── SpendingDonut.jsx   # Donut chart + category legend
│   │   └── RecentActivity.jsx  # Latest 6 transactions feed
│   │
│   ├── transactions/
│   │   ├── FilterBar.jsx       # Search + type + category + sort filters
│   │   ├── TransactionTable.jsx# Sortable table with edit/delete (admin)
│   │   └── TxModal.jsx         # Add / edit transaction modal
│   │
│   ├── insights/
│   │   ├── InsightCards.jsx    # 4 key insight metric cards
│   │   ├── MonthlyComparison.jsx # Grouped bar chart by month
│   │   └── CategoryBreakdown.jsx # Animated progress-bar breakdown
│   │
│   └── ui/
│       ├── Card.jsx            # Base card container
│       ├── Badge.jsx           # Income / expense type badge
│       ├── CategoryDot.jsx     # Colored category indicator dot
│       ├── ChartTooltip.jsx    # Shared Recharts tooltip
│       └── EmptyState.jsx      # No-data fallback UI
│
├── views/
│   ├── Dashboard.jsx           # Dashboard page layout
│   ├── Transactions.jsx        # Transactions page layout
│   └── Insights.jsx            # Insights page layout
│
├── hooks/
│   ├── useTheme.js             # Returns active dark/light theme object
│   ├── useStats.js             # Computes balance, income, expense stats
│   ├── useMonthly.js           # Groups transactions by month for charts
│   ├── useCategoryBreakdown.js # Aggregates expenses by category
│   └── useFilteredTransactions.js # Applies filters + sorting
│
├── data/
│   └── mockTransactions.js     # 53 mock transactions (Nov 2024 – Apr 2025)
│
├── utils/
│   ├── formatters.js           # Currency, date, compact number formatters
│   └── exportCSV.js            # CSV and JSON export utilities
│
├── constants/
│   └── index.js                # Categories, colors, nav items, storage key
│
├── theme/
│   └── index.js                # Dark and light theme token objects
│
├── App.jsx                     # Root shell — layout + view routing
├── main.jsx                    # React DOM entry point
└── index.css                   # Global resets + keyframe animations
```

---

## Features

### Dashboard
- Summary cards — Total Balance, Monthly Income, Monthly Expenses with % change vs prior month
- Area chart showing 6-month income vs expense trend with gradient fills
- Donut chart for spending breakdown by category
- Recent activity feed showing the 6 latest transactions

### Transactions
- Full table with all 53 mock transactions (date, description, category, type, amount)
- Live search across description and category fields
- Filter by type (income / expense) and category
- Sort by date (newest/oldest) or amount (highest/lowest)
- Clear filters button when active
- Export filtered results as CSV or JSON
- Admin-only: Add, Edit, Delete transactions

### Insights
- 4 smart insight cards: top spending category, savings rate, month-on-month expense change, concentration risk
- Grouped bar chart comparing income vs expenses month by month
- Animated horizontal progress bars showing expense share per category

### Role-Based UI
Switch roles from the top-right dropdown:

| Feature                   | Admin | Viewer |
|---------------------------|-------|--------|
| View all data             | ✅    | ✅     |
| Add transactions          | ✅    | ❌     |
| Edit transactions         | ✅    | ❌     |
| Delete transactions       | ✅    | ❌     |
| Read-only badge shown     | ❌    | ✅     |

### Optional Enhancements (all included)
- 🌙 **Dark / light mode** — toggle in top bar, persisted to localStorage
- 💾 **Data persistence** — transactions, theme, and role survive page refresh via localStorage
- 📥 **Export** — CSV and JSON download of filtered transaction data
- ✨ **Animations** — `fadeUp` stagger on cards, `scaleIn` on modal, `transition` on hover rows and progress bars
- 📱 **Responsive** — desktop sidebar layout + mobile bottom tab navigation

---

## State Management

All state lives in a single `AppContext` using `useReducer`. Actions:

| Action               | Description                        |
|----------------------|------------------------------------|
| `SET_ROLE`           | Switch between admin / viewer      |
| `TOGGLE_DARK`        | Flip dark ↔ light theme            |
| `SET_VIEW`           | Navigate between pages             |
| `SET_FILTER`         | Update any filter field            |
| `RESET_FILTERS`      | Clear all active filters           |
| `ADD_TRANSACTION`    | Add a new transaction (admin only) |
| `EDIT_TRANSACTION`   | Update an existing transaction     |
| `DELETE_TRANSACTION` | Remove a transaction by id         |
| `HYDRATE`            | Rehydrate state from localStorage  |

---

## Data

Mock transactions span **Nov 2024 – Apr 2025** with realistic INR amounts across 11 categories:
- **Income**: Salary, Freelance, Investment, Other Income  
- **Expenses**: Food & Dining, Transport, Shopping, Utilities, Healthcare, Entertainment, Investment SIP

---

## Build for Production

```bash
npm run build
# Output goes to /dist — ready to deploy on Vercel, Netlify, or any static host
```
