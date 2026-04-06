import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../../context/AppContext'
import { CATEGORIES } from '../../data/mockData'

const inputClass = "w-full text-[13px] px-2.5 py-1.5 border border-[var(--color-border-strong)] dark:border-[var(--color-dark-border-strong)] rounded-lg bg-[var(--color-surface-primary)] dark:bg-[var(--color-dark-surface-primary)] text-[var(--color-text-primary)] dark:text-[var(--color-dark-text-primary)] outline-none focus:ring-2 focus:ring-[var(--color-accent)]/30"

const emptyForm = {
  date: new Date().toISOString().slice(0, 10),
  description: '',
  amount: '',
  category: '',
  type: 'expense',
}

export default function TransactionForm({ isOpen, onClose, editingTransaction }) {
  const { dispatch } = useApp()
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (editingTransaction) {
      setForm({
        date: editingTransaction.date,
        description: editingTransaction.description,
        amount: String(editingTransaction.amount),
        category: editingTransaction.category,
        type: editingTransaction.type,
      })
    } else {
      setForm(emptyForm)
    }
    setErrors({})
  }, [editingTransaction, isOpen])

  const validate = () => {
    const errs = {}
    if (!form.date) errs.date = 'Required'
    if (!form.description.trim()) errs.description = 'Required'
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0) errs.amount = 'Valid amount required'
    if (!form.category) errs.category = 'Required'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    const transaction = { ...form, amount: parseFloat(Number(form.amount).toFixed(2)) }
    if (editingTransaction) {
      dispatch({ type: 'EDIT_TRANSACTION', payload: { ...transaction, id: editingTransaction.id } })
    } else {
      dispatch({ type: 'ADD_TRANSACTION', payload: transaction })
    }
    onClose()
  }

  const categories = form.type === 'income' ? CATEGORIES.income : CATEGORIES.expense

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-50"
            onClick={onClose}
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[var(--color-surface-primary)] dark:bg-[var(--color-dark-surface-primary)] rounded-xl border border-[var(--color-border-strong)] dark:border-[var(--color-dark-border-strong)] p-6 w-full max-w-[400px]"
            >
              <h3 className="text-base font-medium text-[var(--color-text-primary)] dark:text-[var(--color-dark-text-primary)] mb-4">
                {editingTransaction ? 'Edit transaction' : 'Add transaction'}
              </h3>

              <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                  <label className="block text-xs text-[var(--color-text-secondary)] dark:text-[var(--color-dark-text-secondary)] mb-1">Description</label>
                  <input type="text" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="e.g. Grocery store" className={`${inputClass} ${errors.description ? 'border-[var(--color-negative)]!' : ''}`} />
                </div>

                <div>
                  <label className="block text-xs text-[var(--color-text-secondary)] dark:text-[var(--color-dark-text-secondary)] mb-1">Amount ($)</label>
                  <input type="number" step="0.01" min="0" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="0.00" className={`${inputClass} ${errors.amount ? 'border-[var(--color-negative)]!' : ''}`} />
                </div>

                <div>
                  <label className="block text-xs text-[var(--color-text-secondary)] dark:text-[var(--color-dark-text-secondary)] mb-1">Date</label>
                  <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className={inputClass} />
                </div>

                <div>
                  <label className="block text-xs text-[var(--color-text-secondary)] dark:text-[var(--color-dark-text-secondary)] mb-1">Type</label>
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value, category: '' })} className={inputClass}>
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-[var(--color-text-secondary)] dark:text-[var(--color-dark-text-secondary)] mb-1">Category</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={`${inputClass} ${errors.category ? 'border-[var(--color-negative)]!' : ''}`}>
                    <option value="">Select category</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-2 justify-end pt-2">
                  <button type="button" onClick={onClose} className="text-[13px] px-3.5 py-1.5 border border-[var(--color-border-strong)] dark:border-[var(--color-dark-border-strong)] rounded-lg bg-[var(--color-surface-primary)] dark:bg-[var(--color-dark-surface-primary)] text-[var(--color-text-primary)] dark:text-[var(--color-dark-text-primary)] hover:bg-[var(--color-surface-secondary)] dark:hover:bg-[var(--color-dark-surface-hover)] transition-colors cursor-pointer">
                    Cancel
                  </button>
                  <button type="submit" className="text-[13px] px-3.5 py-1.5 rounded-lg bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent-hover)] border border-[var(--color-accent)] transition-colors cursor-pointer">
                    Save
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
