import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../../context/AppContext'
import { formatCurrency, formatDate, getMonthKey, getMonthLabel } from '../../utils/helpers'
import TransactionFilters from './TransactionFilters'
import TransactionForm from './TransactionForm'
import EmptyState from '../ui/EmptyState'

export default function TransactionList() {
  const { state, dispatch, getFilteredTransactions } = useApp()
  const [formOpen, setFormOpen] = useState(false)
  const [editingTx, setEditingTx] = useState(null)

  const isAdmin = state.role === 'admin'
  const transactions = getFilteredTransactions()
  const { groupBy } = state.filters

  const handleEdit = (tx) => { setEditingTx(tx); setFormOpen(true) }
  const handleDelete = (id) => dispatch({ type: 'DELETE_TRANSACTION', payload: id })
  const handleAdd = () => { setEditingTx(null); setFormOpen(true) }

  const grouped = groupTransactions(transactions, groupBy)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
      {/* Filters */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex-1 min-w-0">
          <TransactionFilters />
        </div>
        {isAdmin && (
          <button
            onClick={handleAdd}
            className="text-[13px] px-3.5 py-1.5 rounded-lg bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent-hover)] border border-[var(--color-accent)] transition-colors cursor-pointer whitespace-nowrap flex-shrink-0"
          >
            + Add transaction
          </button>
        )}
      </div>

      {/* Table */}
      {transactions.length === 0 ? (
        <EmptyState title="No transactions found" message="Try adjusting your filters or add a new transaction." />
      ) : (
        <div className="bg-[var(--color-surface-primary)] dark:bg-[var(--color-dark-surface-primary)] border border-[var(--color-border)] dark:border-[var(--color-dark-border)] rounded-xl overflow-x-auto">
          <table className="w-full border-collapse text-[13px]">
            <thead>
              <tr>
                <th className="text-left px-3 py-2 font-medium text-xs text-[var(--color-text-secondary)] dark:text-[var(--color-dark-text-secondary)] border-b border-[var(--color-border)] dark:border-[var(--color-dark-border)]">Date</th>
                <th className="text-left px-3 py-2 font-medium text-xs text-[var(--color-text-secondary)] dark:text-[var(--color-dark-text-secondary)] border-b border-[var(--color-border)] dark:border-[var(--color-dark-border)]">Description</th>
                <th className="text-left px-3 py-2 font-medium text-xs text-[var(--color-text-secondary)] dark:text-[var(--color-dark-text-secondary)] border-b border-[var(--color-border)] dark:border-[var(--color-dark-border)]">Category</th>
                <th className="text-left px-3 py-2 font-medium text-xs text-[var(--color-text-secondary)] dark:text-[var(--color-dark-text-secondary)] border-b border-[var(--color-border)] dark:border-[var(--color-dark-border)]">Type</th>
                <th className="text-right px-3 py-2 font-medium text-xs text-[var(--color-text-secondary)] dark:text-[var(--color-dark-text-secondary)] border-b border-[var(--color-border)] dark:border-[var(--color-dark-border)]">Amount</th>
                {isAdmin && (
                  <th className="px-3 py-2 border-b border-[var(--color-border)] dark:border-[var(--color-dark-border)] w-[60px]"></th>
                )}
              </tr>
            </thead>
            <tbody>
              {grouped.map((group) => (
                <AnimatePresence key={group.label} mode="popLayout">
                  {groupBy !== 'none' && (
                    <tr>
                      <td colSpan={isAdmin ? 6 : 5} className="px-3 py-2 bg-[var(--color-surface-secondary)] dark:bg-[var(--color-dark-surface-secondary)] border-b border-[var(--color-border)] dark:border-[var(--color-dark-border)]">
                        <span className="text-xs font-medium text-[var(--color-text-secondary)] dark:text-[var(--color-dark-text-secondary)]">
                          {group.label}
                          <span className="ml-2 font-normal text-[var(--color-text-tertiary)]">
                            ({group.items.length} items)
                          </span>
                        </span>
                      </td>
                    </tr>
                  )}
                  {group.items.map((tx) => (
                    <motion.tr
                      key={tx.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="hover:bg-[var(--color-surface-secondary)] dark:hover:bg-[var(--color-dark-surface-hover)] transition-colors group"
                    >
                      <td className="px-3 py-2 border-b border-[var(--color-border)] dark:border-[var(--color-dark-border)] text-[var(--color-text-secondary)] dark:text-[var(--color-dark-text-secondary)] whitespace-nowrap">
                        {formatDate(tx.date)}
                      </td>
                      <td className="px-3 py-2 border-b border-[var(--color-border)] dark:border-[var(--color-dark-border)] text-[var(--color-text-primary)] dark:text-[var(--color-dark-text-primary)]">
                        {tx.description}
                      </td>
                      <td className="px-3 py-2 border-b border-[var(--color-border)] dark:border-[var(--color-dark-border)]">
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-[var(--color-surface-secondary)] dark:bg-[var(--color-dark-surface-secondary)] text-[var(--color-text-secondary)] dark:text-[var(--color-dark-text-secondary)]">
                          {tx.category}
                        </span>
                      </td>
                      <td className="px-3 py-2 border-b border-[var(--color-border)] dark:border-[var(--color-dark-border)]">
                        <span className={`text-[11px] font-medium px-2 py-0.5 rounded-md ${
                          tx.type === 'income'
                            ? 'bg-[var(--color-positive-light)] text-[var(--color-positive)] dark:bg-green-900/30 dark:text-green-300'
                            : 'bg-[var(--color-negative-light)] text-[var(--color-negative)] dark:bg-red-900/30 dark:text-red-300'
                        }`}>
                          {tx.type}
                        </span>
                      </td>
                      <td className={`px-3 py-2 border-b border-[var(--color-border)] dark:border-[var(--color-dark-border)] text-right font-medium whitespace-nowrap ${
                        tx.type === 'income' ? 'text-[var(--color-positive)]' : 'text-[var(--color-negative)]'
                      }`}>
                        {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                      </td>
                      {isAdmin && (
                        <td className="px-3 py-2 border-b border-[var(--color-border)] dark:border-[var(--color-dark-border)]">
                          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => handleEdit(tx)}
                              className="text-[11px] px-2 py-0.5 rounded border border-[var(--color-border-strong)] dark:border-[var(--color-dark-border-strong)] bg-[var(--color-surface-primary)] dark:bg-[var(--color-dark-surface-primary)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-secondary)] dark:hover:bg-[var(--color-dark-surface-hover)] transition-colors cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(tx.id)}
                              className="text-[11px] px-2 py-0.5 rounded bg-[var(--color-negative)] text-white hover:bg-[#791F1F] transition-colors cursor-pointer border border-[var(--color-negative)]"
                            >
                              ✕
                            </button>
                          </div>
                        </td>
                      )}
                    </motion.tr>
                  ))}
                </AnimatePresence>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <TransactionForm
        isOpen={formOpen}
        onClose={() => { setFormOpen(false); setEditingTx(null) }}
        editingTransaction={editingTx}
      />
    </motion.div>
  )
}

function groupTransactions(transactions, groupBy) {
  if (groupBy === 'none') {
    return [{ label: 'all', items: transactions, total: 0 }]
  }
  const map = new Map()
  for (const tx of transactions) {
    const key = groupBy === 'category' ? tx.category : getMonthKey(tx.date)
    if (!map.has(key)) map.set(key, [])
    map.get(key).push(tx)
  }
  return Array.from(map.entries())
    .sort((a, b) => groupBy === 'month' ? b[0].localeCompare(a[0]) : a[0].localeCompare(b[0]))
    .map(([key, items]) => ({
      label: groupBy === 'month' ? getMonthLabel(key) : key,
      items,
      total: items.reduce((s, t) => s + (t.type === 'income' ? t.amount : -t.amount), 0),
    }))
}
