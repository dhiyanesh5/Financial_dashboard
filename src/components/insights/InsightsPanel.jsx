import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useApp } from '../../context/AppContext'
import {
  getMonthlyData,
  getHighestSpendingCategory,
  calcTotalIncome,
  calcTotalExpenses,
  getSpendingByCategory,
  formatCurrency,
} from '../../utils/helpers'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-[var(--color-surface-primary)] dark:bg-[var(--color-dark-surface-primary)] border border-[var(--color-border)] dark:border-[var(--color-dark-border)] rounded-lg shadow-sm p-2.5">
      <p className="text-xs font-medium text-[var(--color-text-primary)] dark:text-[var(--color-dark-text-primary)] mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="text-[11px]" style={{ color: p.fill }}>
          {p.name}: {formatCurrency(p.value)}
        </p>
      ))}
    </div>
  )
}

const cardAnim = {
  hidden: { opacity: 0, y: 12 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.3 } }),
}

export default function InsightsPanel() {
  const { state } = useApp()
  const { transactions } = state

  const monthlyData = getMonthlyData(transactions)
  const topCategory = getHighestSpendingCategory(transactions)
  const totalIncome = calcTotalIncome(transactions)
  const totalExpenses = calcTotalExpenses(transactions)
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0
  const avgMonthlyExpense = monthlyData.length > 0 ? monthlyData.reduce((s, d) => s + d.expenses, 0) / monthlyData.length : 0

  const lastMonth = monthlyData.length >= 1 ? monthlyData[monthlyData.length - 1] : null
  const prevMonth = monthlyData.length >= 2 ? monthlyData[monthlyData.length - 2] : null
  const expenseChange = prevMonth && prevMonth.expenses > 0
    ? ((lastMonth.expenses - prevMonth.expenses) / prevMonth.expenses) * 100
    : null

  // Best savings month
  const bestMonth = monthlyData.reduce((best, d) => {
    const savings = d.income - d.expenses
    if (!best || savings > best.savings) return { label: d.label, savings }
    return best
  }, null)

  const insightCards = [
    {
      icon: '📊',
      title: 'Highest spending category',
      value: topCategory ? topCategory.name : 'N/A',
      sub: topCategory ? `${formatCurrency(topCategory.value)} total` : '',
    },
    {
      icon: '📈',
      title: 'Expense change (last month)',
      value: expenseChange !== null ? `${expenseChange > 0 ? '+' : ''}${expenseChange.toFixed(1)}%` : 'N/A',
      sub: expenseChange !== null ? (expenseChange > 0 ? 'Up from previous month' : 'Down from previous month') : 'Not enough data',
      negative: expenseChange !== null && expenseChange > 0,
    },
    {
      icon: '💰',
      title: 'Net savings',
      value: formatCurrency(totalIncome - totalExpenses),
      sub: `${savingsRate.toFixed(1)}% of total income`,
      negative: totalIncome - totalExpenses < 0,
    },
    {
      icon: '📅',
      title: 'Avg monthly expenses',
      value: formatCurrency(avgMonthlyExpense),
      sub: `Based on ${monthlyData.length} months of data`,
    },
    {
      icon: '🏦',
      title: 'Total transactions',
      value: transactions.length,
      sub: `${transactions.filter(t => t.type === 'income').length} income · ${transactions.filter(t => t.type === 'expense').length} expense`,
    },
    {
      icon: '✅',
      title: 'Best savings month',
      value: bestMonth ? bestMonth.label : 'N/A',
      sub: 'Highest net positive month',
    },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
      {/* Insight Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {insightCards.map((card, i) => (
          <motion.div
            key={card.title}
            custom={i}
            variants={cardAnim}
            initial="hidden"
            animate="visible"
            // Using your predefined dash-box class + flex column to prevent clipping
            className="dash-box flex flex-col h-full justify-between min-h-[120px]"
          >
            <div>
              <div className="text-[20px] mb-2 leading-none">{card.icon}</div>
              <p className="text-[12px] text-[var(--color-text-secondary)] dark:text-[var(--color-dark-text-secondary)] mb-1">{card.title}</p>
              <p className={`text-[18px] font-medium leading-tight ${card.negative ? 'text-[var(--color-negative)]' : 'text-[var(--color-text-primary)] dark:text-[var(--color-dark-text-primary)]'}`}>
                {card.value}
              </p>
            </div>
            <p className="text-[12px] text-[var(--color-text-secondary)] dark:text-[var(--color-dark-text-secondary)] mt-1">{card.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Monthly Income vs Expenses */}
      
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="dash-box mt-6"
      >
        <h3 className="text-[13px] font-medium text-[var(--color-text-secondary)] dark:text-[var(--color-dark-text-secondary)] mb-2">
          Monthly income vs expenses
        </h3>
        <div className="flex gap-3 mb-3">
          <span className="flex items-center gap-1 text-[11px] text-[var(--color-text-secondary)] dark:text-[var(--color-dark-text-secondary)]">
            <span className="w-2.5 h-2.5 rounded-sm bg-[rgba(99,153,34,0.7)]" /> Income
          </span>
          <span className="flex items-center gap-1 text-[11px] text-[var(--color-text-secondary)] dark:text-[var(--color-dark-text-secondary)]">
            <span className="w-2.5 h-2.5 rounded-sm bg-[rgba(163,45,45,0.7)]" /> Expenses
          </span>
        </div>
        <div className="h-[220px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData} margin={{ top: 5, right: 5, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#9c9c99' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9c9c99' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="income" name="Income" fill="rgba(99,153,34,0.7)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expenses" name="Expenses" fill="rgba(163,45,45,0.7)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </motion.div>
  )
}
