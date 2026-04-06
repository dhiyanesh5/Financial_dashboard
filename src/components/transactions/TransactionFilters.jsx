import { motion } from 'framer-motion'
import { useApp } from '../../context/AppContext'
import { ALL_CATEGORIES } from '../../data/mockData'

const selectClass = "text-[13px] px-2.5 py-1.5 border border-[var(--color-border-strong)] dark:border-[var(--color-dark-border-strong)] rounded-lg bg-[var(--color-surface-primary)] dark:bg-[var(--color-dark-surface-primary)] text-[var(--color-text-primary)] dark:text-[var(--color-dark-text-primary)] outline-none focus:ring-2 focus:ring-[var(--color-accent)]/30 cursor-pointer"

const inputClass = "text-[13px] px-2.5 py-1.5 border border-[var(--color-border-strong)] dark:border-[var(--color-dark-border-strong)] rounded-lg bg-[var(--color-surface-primary)] dark:bg-[var(--color-dark-surface-primary)] text-[var(--color-text-primary)] dark:text-[var(--color-dark-text-primary)] outline-none focus:ring-2 focus:ring-[var(--color-accent)]/30"

export default function TransactionFilters() {
  const { state, dispatch } = useApp()
  const { filters } = state

  const set = (updates) => dispatch({ type: 'SET_FILTERS', payload: updates })
  const reset = () => dispatch({ type: 'RESET_FILTERS' })

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-wrap gap-2 items-center mb-3"
    >
      {/* Search */}
      <input
        type="text"
        placeholder="Search transactions..."
        value={filters.search}
        onChange={(e) => set({ search: e.target.value })}
        className={`${inputClass} flex-1 min-w-[120px]`}
      />

      {/* Type filter */}
      <select value={filters.type} onChange={(e) => set({ type: e.target.value })} className={selectClass}>
        <option value="all">All types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      {/* Category filter */}
      <select value={filters.category} onChange={(e) => set({ category: e.target.value })} className={selectClass}>
        <option value="all">All categories</option>
        {ALL_CATEGORIES.map((cat) => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>

      {/* Sort */}
      <select
        value={`${filters.sortBy}-${filters.sortOrder}`}
        onChange={(e) => {
          const [sortBy, sortOrder] = e.target.value.split('-')
          set({ sortBy, sortOrder })
        }}
        className={selectClass}
      >
        <option value="date-desc">Newest first</option>
        <option value="date-asc">Oldest first</option>
        <option value="amount-desc">Highest amount</option>
        <option value="amount-asc">Lowest amount</option>
      </select>

      {/* Group By */}
      <select value={filters.groupBy} onChange={(e) => set({ groupBy: e.target.value })} className={selectClass}>
        <option value="none">No grouping</option>
        <option value="category">Group by category</option>
        <option value="month">Group by month</option>
      </select>

      {/* Date range */}
      <input
        type="date"
        value={filters.dateFrom}
        onChange={(e) => set({ dateFrom: e.target.value })}
        className={`${inputClass} w-[130px]`}
      />
      <input
        type="date"
        value={filters.dateTo}
        onChange={(e) => set({ dateTo: e.target.value })}
        className={`${inputClass} w-[130px]`}
      />

      {/* Reset */}
      <button
        onClick={reset}
        className="text-[13px] px-3 py-1.5 border border-[var(--color-border-strong)] dark:border-[var(--color-dark-border-strong)] rounded-lg bg-[var(--color-surface-primary)] dark:bg-[var(--color-dark-surface-primary)] text-[var(--color-text-secondary)] dark:text-[var(--color-dark-text-secondary)] hover:bg-[var(--color-surface-secondary)] dark:hover:bg-[var(--color-dark-surface-hover)] transition-colors cursor-pointer"
      >
        Reset
      </button>
    </motion.div>
  )
}
