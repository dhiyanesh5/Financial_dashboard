# FinDash - Finance Dashboard UI

A clean, interactive finance dashboard built with React for tracking and understanding personal financial activity. Features real-time summaries, interactive charts, transaction management, and financial insights.

## Live Demo Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Features

### Core Features

- **Dashboard Overview** - Summary cards displaying Total Balance, Total Income, and Total Expenses with animated entrance effects
- **Time-Based Visualization** - Area chart showing monthly balance trends (Jan-Apr 2026)
- **Categorical Visualization** - Donut chart showing spending breakdown by category with percentage labels
- **Transactions Section** - Full transaction list with date, amount, category, type, and description
- **Filtering & Search** - Search by description/category, filter by type (income/expense), category, and date range
- **Sorting** - Sort transactions by date, amount, or category in ascending/descending order
- **Role-Based UI (RBAC)** - Toggle between Admin (add/edit/delete transactions) and Viewer (read-only) roles via header controls
- **Insights Section** - Top spending category, savings rate, average monthly expense, month-over-month change, income vs expenses comparison chart, and top 5 category progress bars
- **State Management** - React Context + useReducer for centralized state handling (transactions, filters, role, theme)
- **Responsive Design** - Fully responsive layout for mobile, tablet, and desktop with collapsible sidebar
- **Empty/No-Data States** - Graceful handling when filters return no results

### Bonus Features

- **Dark Mode** - Toggle between light and dark themes with smooth transitions; preference persisted to localStorage
- **Data Persistence** - All transactions and preferences (role, theme) saved to localStorage and restored on reload
- **Mock API Integration** - Simulated async data fetching with 800ms delay and loading spinner on initial load
- **Animations & Transitions** - Framer Motion animations for page transitions, card entrances, list items, and interactive elements
- **Export Functionality** - Export filtered transactions as CSV or JSON files via the header Export dropdown
- **Advanced Filtering & Grouping** - Group transactions by category or month with group headers showing item count and net total

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| Vite 5 | Build tool & dev server |
| Tailwind CSS 4 | Utility-first styling |
| Recharts | Charts (Area, Pie, Bar) |
| Framer Motion | Animations & transitions |
| Lucide React | Icon library |
| React Context + useReducer | State management |

## Project Structure

```
src/
├── components/
│   ├── dashboard/          # SummaryCards, BalanceTrendChart, SpendingBreakdown
│   ├── transactions/       # TransactionList, TransactionFilters, TransactionForm
│   ├── insights/           # InsightsPanel (cards, bar chart, progress bars)
│   ├── layout/             # Header (nav, role toggle, theme, export), Sidebar
│   └── ui/                 # EmptyState, LoadingSpinner
├── context/
│   └── AppContext.jsx      # Global state provider with reducer
├── data/
│   └── mockData.js         # 48 mock transactions across 4 months
├── hooks/
│   └── useLocalStorage.js  # LocalStorage persistence hook
├── utils/
│   ├── helpers.js          # Currency/date formatting, aggregation functions
│   ├── mockApi.js          # Simulated API with async delays
│   └── export.js           # CSV/JSON export utilities
├── App.jsx                 # Main app with view routing
├── main.jsx                # Entry point with AppProvider
└── index.css               # Tailwind imports & custom styles
```

## Approach & Design Decisions

1. **Context + useReducer over Redux** - Chosen for simplicity and zero extra dependencies. The app's state complexity doesn't warrant a full Redux setup, while useReducer provides predictable state transitions.

2. **Tailwind CSS** - Enables rapid UI development with consistent design tokens, built-in responsive utilities, and native dark mode support via the `class` strategy.

3. **Component Architecture** - Each view (Dashboard, Transactions, Insights) is self-contained with its own sub-components. Shared UI elements (EmptyState, LoadingSpinner) live in a common `ui/` folder.

4. **Mock API Pattern** - Simulates real-world async data loading to demonstrate proper loading state handling and UX considerations for production apps.

5. **LocalStorage Persistence** - Transactions, theme preference, and role selection persist across browser sessions without requiring a backend.

6. **Framer Motion** - Used sparingly for meaningful transitions (page switches, card entrances, list animations) rather than excessive decoration.

## Role-Based Access

| Feature | Admin | Viewer |
|---|---|---|
| View dashboard & charts | Yes | Yes |
| View transactions | Yes | Yes |
| Add new transaction | Yes | No |
| Edit transaction | Yes | No |
| Delete transaction | Yes | No |
| Export data | Yes | Yes |
| Toggle theme | Yes | Yes |
