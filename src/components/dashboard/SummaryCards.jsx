import { motion } from 'framer-motion'
import { useApp } from '../../context/AppContext'
import { formatCurrency, calcBalance, calcTotalIncome, calcTotalExpenses } from '../../utils/helpers'

const cardVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.3 },
  }),
}

export default function SummaryCards() {
  const { state } = useApp()
  const { transactions } = state

  const balance = calcBalance(transactions)
  const income = calcTotalIncome(transactions)
  const expenses = calcTotalExpenses(transactions)
  const savingsRate = income > 0 ? ((income - expenses) / income * 100) : 0

  const cards = [
    {
      label: 'Total balance',
      value: formatCurrency(balance),
      sub: balance >= 0 ? 'Positive balance' : 'Negative balance',
      subClass: balance >= 0 ? 'text-[var(--color-positive)]' : 'text-[var(--color-negative)]',
      valueClass: '',
    },
    {
      label: 'Total income',
      value: formatCurrency(income),
      sub: `${transactions.filter((t) => t.type === 'income').length} transactions`,
      subClass: 'text-[var(--color-text-tertiary)] dark:text-[var(--color-dark-text-tertiary)]',
      valueClass: 'text-[var(--color-positive)]',
    },
    {
      label: 'Total expenses',
      value: formatCurrency(expenses),
      sub: `${transactions.filter((t) => t.type === 'expense').length} transactions`,
      subClass: 'text-[var(--color-text-tertiary)] dark:text-[var(--color-dark-text-tertiary)]',
      valueClass: 'text-[var(--color-negative)]',
    },
    {
      label: 'Savings rate',
      value: `${Math.round(savingsRate)}%`,
      sub: 'of income saved',
      subClass: savingsRate >= 0 ? 'text-[var(--color-positive)]' : 'text-[var(--color-negative)]',
      valueClass: '',
    },
  ]

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {cards.map((card, i) => (
        <motion.div
          key={card.label}
          custom={i}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          className="bg-[var(--color-surface-secondary)] dark:bg-[var(--color-dark-surface-secondary)] rounded-lg p-4"
        >
          <p className="text-xs text-[var(--color-text-secondary)] dark:text-[var(--color-dark-text-secondary)] mb-1.5">
            {card.label}
          </p>
          <p className={`text-[22px] font-medium ${card.valueClass || 'text-[var(--color-text-primary)] dark:text-[var(--color-dark-text-primary)]'}`}>
            {card.value}
          </p>
          <p className={`text-[11px] mt-1 ${card.subClass}`}>{card.sub}</p>
        </motion.div>
      ))}
    </div>
  )
}
