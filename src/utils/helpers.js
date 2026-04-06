export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount)
}

export function formatDate(dateStr) {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function formatMonth(dateStr) {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
  })
}

export function getMonthKey(dateStr) {
  return dateStr.slice(0, 7) // "2026-01"
}

export function getMonthLabel(monthKey) {
  const [year, month] = monthKey.split('-')
  const date = new Date(Number(year), Number(month) - 1)
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
}

export function calcTotalIncome(transactions) {
  return transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)
}

export function calcTotalExpenses(transactions) {
  return transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)
}

export function calcBalance(transactions) {
  return calcTotalIncome(transactions) - calcTotalExpenses(transactions)
}

export function getSpendingByCategory(transactions) {
  const expenses = transactions.filter((t) => t.type === 'expense')
  const map = {}
  for (const t of expenses) {
    map[t.category] = (map[t.category] || 0) + t.amount
  }
  return Object.entries(map)
    .map(([name, value]) => ({ name, value: Math.round(value * 100) / 100 }))
    .sort((a, b) => b.value - a.value)
}

export function getMonthlyData(transactions) {
  const map = {}
  for (const t of transactions) {
    const key = getMonthKey(t.date)
    if (!map[key]) map[key] = { month: key, income: 0, expenses: 0 }
    if (t.type === 'income') map[key].income += t.amount
    else map[key].expenses += t.amount
  }
  return Object.values(map)
    .sort((a, b) => a.month.localeCompare(b.month))
    .map((d) => ({
      ...d,
      label: getMonthLabel(d.month),
      balance: Math.round((d.income - d.expenses) * 100) / 100,
      income: Math.round(d.income * 100) / 100,
      expenses: Math.round(d.expenses * 100) / 100,
    }))
}

export function getHighestSpendingCategory(transactions) {
  const categories = getSpendingByCategory(transactions)
  return categories.length > 0 ? categories[0] : null
}

export function generateId(transactions) {
  return transactions.length > 0
    ? Math.max(...transactions.map((t) => t.id)) + 1
    : 1
}
