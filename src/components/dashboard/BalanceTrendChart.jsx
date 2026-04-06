import { motion } from 'framer-motion'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useApp } from '../../context/AppContext'
import { getMonthlyData, formatCurrency } from '../../utils/helpers'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-[var(--color-surface-primary)] dark:bg-[var(--color-dark-surface-primary)] border border-[var(--color-border)] dark:border-[var(--color-dark-border)] rounded-lg shadow-sm p-2.5">
      <p className="text-xs font-medium text-[var(--color-text-primary)] dark:text-[var(--color-dark-text-primary)] mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="text-[11px]" style={{ color: p.color }}>
          {p.name}: {formatCurrency(p.value)}
        </p>
      ))}
    </div>
  )
}

export default function BalanceTrendChart() {
  const { state } = useApp()
  const data = getMonthlyData(state.transactions)

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.3 }}
      className="bg-[var(--color-surface-primary)] dark:bg-[var(--color-dark-surface-primary)] rounded-xl border border-[var(--color-border)] dark:border-[var(--color-dark-border)] p-4"
    >
      <h3 className="text-[13px] font-medium text-[var(--color-text-secondary)] dark:text-[var(--color-dark-text-secondary)] mb-3">
        Balance trend (last 6 months)
      </h3>
      <div className="h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 5, left: -10, bottom: 5 }}>
            <defs>
              <linearGradient id="balGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#185FA5" stopOpacity={0.08} />
                <stop offset="95%" stopColor="#185FA5" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 11, fill: '#9c9c99' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#9c9c99' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="balance"
              name="Balance"
              stroke="#185FA5"
              strokeWidth={2}
              fill="url(#balGrad)"
              dot={{ fill: '#185FA5', strokeWidth: 0, r: 3.5 }}
              activeDot={{ r: 5, fill: '#185FA5', stroke: '#fff', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}
