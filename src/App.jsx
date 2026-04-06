import { AnimatePresence, motion } from 'framer-motion'
import { LayoutDashboard, ArrowLeftRight, Lightbulb } from 'lucide-react'
import { useApp } from './context/AppContext'
import Header from './components/layout/Header'
import SummaryCards from './components/dashboard/SummaryCards'
import BalanceTrendChart from './components/dashboard/BalanceTrendChart'
import SpendingBreakdown from './components/dashboard/SpendingBreakdown'
import TransactionList from './components/transactions/TransactionList'
import InsightsPanel from './components/insights/InsightsPanel'
import LoadingSpinner from './components/ui/LoadingSpinner'

const tabs = [
  { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'insights', label: 'Insights', icon: Lightbulb },
]

const pageVariants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.25 } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.15 } },
}

function DashboardView() {
  return (
    // Changed space-y-5 to space-y-8 for vertical breathing room
    <motion.div key="dashboard" variants={pageVariants} initial="initial" animate="animate" exit="exit" className="space-y-8">
      <SummaryCards />
      {/* Changed gap-4 to gap-6 for better horizontal breathing room */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <BalanceTrendChart />
        <SpendingBreakdown />
      </div>
    </motion.div>
  )
}

function TransactionsView() {
  return (
    <motion.div key="transactions" variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <TransactionList />
    </motion.div>
  )
}

function InsightsView() {
  return (
    <motion.div key="insights" variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <InsightsPanel />
    </motion.div>
  )
}

export default function App() {
  const { state, dispatch } = useApp()

  return (
    <div className="min-h-screen bg-[var(--color-surface)] dark:bg-[var(--color-dark-surface)] transition-colors duration-200">
      {/* EVERYTHING goes inside the wrapper now to center it! */}
      <div className="wrapper">
        <Header />

        {/* Tab Navigation */}
        <nav className="flex gap-1 border-b border-[var(--color-border)] dark:border-[var(--color-dark-border)] mb-5">
          {tabs.map((tab) => {
            const active = state.activeView === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => dispatch({ type: 'SET_VIEW', payload: tab.id })}
                className={`flex items-center gap-1.5 text-[13px] px-3.5 py-2 -mb-px border-b-2 transition-colors cursor-pointer ${
                  active
                    ? 'border-[var(--color-accent)] text-[var(--color-text-primary)] dark:text-[var(--color-dark-text-primary)] font-medium'
                    : 'border-transparent text-[var(--color-text-secondary)] dark:text-[var(--color-dark-text-secondary)] hover:text-[var(--color-text-primary)] dark:hover:text-[var(--color-dark-text-primary)]'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            )
          })}
        </nav>

        {/* Content */}
        <main className="pb-12">
          {state.loading ? (
            <LoadingSpinner />
          ) : (
            <AnimatePresence mode="wait">
              {state.activeView === 'dashboard' && <DashboardView />}
              {state.activeView === 'transactions' && <TransactionsView />}
              {state.activeView === 'insights' && <InsightsView />}
            </AnimatePresence>
          )}
        </main>
      </div>
    </div>
  )
}