import { motion } from 'framer-motion'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { useApp } from '../../context/AppContext'
import { getSpendingByCategory, formatCurrency } from '../../utils/helpers'

const COLORS = {
  'Bills & Utilities': '#185FA5',
  'Groceries': '#639922',
  'Travel': '#BA7517',
  'Shopping': '#D85A30',
  'Food & Dining': '#1D9E75',
  'Transportation': '#BA7517',
  'Entertainment': '#7F77DD',
  'Education': '#0F6E56',
  'Healthcare': '#1D9E75',
  'Subscriptions': '#888780',
}
const FALLBACK_COLORS = ['#185FA5', '#639922', '#BA7517', '#D85A30', '#7F77DD', '#1D9E75', '#0F6E56', '#888780']

function getColor(name, i) {
  return COLORS[name] || FALLBACK_COLORS[i % FALLBACK_COLORS.length]
}

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const { name, value } = payload[0].payload
  return (
    <div className="bg-[var(--color-surface-primary)] dark:bg-[var(--color-dark-surface-primary)] border border-[var(--color-border)] dark:border-[var(--color-dark-border)] rounded-lg shadow-sm p-2.5">
      <p className="text-xs font-medium text-[var(--color-text-primary)] dark:text-[var(--color-dark-text-primary)]">{name}</p>
      <p className="text-[11px] text-[var(--color-text-secondary)] dark:text-[var(--color-dark-text-secondary)]">{formatCurrency(value)}</p>
    </div>
  )
}

export default function SpendingBreakdown() {
  const { state } = useApp()
  const data = getSpendingByCategory(state.transactions)
  const total = data.reduce((sum, d) => sum + d.value, 0)

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.3 }}
      className="bg-[var(--color-surface-primary)] dark:bg-[var(--color-dark-surface-primary)] rounded-xl border border-[var(--color-border)] dark:border-[var(--color-dark-border)] p-4"
    >
      <h3 className="text-[13px] font-medium text-[var(--color-text-secondary)] dark:text-[var(--color-dark-text-secondary)] mb-3">
        Spending by category
      </h3>

      {/* Legend */}
      <div className="flex flex-wrap gap-x-3 gap-y-1 mb-3">
        {data.map((item, i) => (
          <span key={item.name} className="flex items-center gap-1 text-[11px] text-[var(--color-text-secondary)] dark:text-[var(--color-dark-text-secondary)]">
            <span
              className="w-2.5 h-2.5 rounded-sm flex-shrink-0"
              style={{ backgroundColor: getColor(item.name, i) }}
            />
            {item.name} {total > 0 ? `${((item.value / total) * 100).toFixed(1)}%` : ''}
          </span>
        ))}
      </div>

      {/* Chart */}
      <div className="h-[170px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={75}
              paddingAngle={2}
              dataKey="value"
              stroke="#fff"
              strokeWidth={2}
            >
              {data.map((item, i) => (
                <Cell key={i} fill={getColor(item.name, i)} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}
