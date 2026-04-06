import { createContext, useContext, useReducer, useEffect, useCallback } from 'react'
import { fetchTransactions } from '../utils/mockApi'
import { generateId } from '../utils/helpers'

const AppContext = createContext(null)

const initialState = {
  transactions: [],
  loading: true,
  role: localStorage.getItem('finance_role') || 'admin', // 'admin' | 'viewer'
  theme: localStorage.getItem('finance_theme') || 'light', // 'light' | 'dark'
  activeView: 'dashboard', // 'dashboard' | 'transactions' | 'insights'
  filters: {
    search: '',
    type: 'all', // 'all' | 'income' | 'expense'
    category: 'all',
    dateFrom: '',
    dateTo: '',
    sortBy: 'date', // 'date' | 'amount' | 'category'
    sortOrder: 'desc', // 'asc' | 'desc'
    groupBy: 'none', // 'none' | 'category' | 'month'
  },
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_TRANSACTIONS':
      return { ...state, transactions: action.payload, loading: false }

    case 'ADD_TRANSACTION': {
      const newTx = { ...action.payload, id: generateId(state.transactions) }
      const updated = [newTx, ...state.transactions]
      localStorage.setItem('finance_transactions', JSON.stringify(updated))
      return { ...state, transactions: updated }
    }

    case 'EDIT_TRANSACTION': {
      const edited = state.transactions.map((t) =>
        t.id === action.payload.id ? action.payload : t
      )
      localStorage.setItem('finance_transactions', JSON.stringify(edited))
      return { ...state, transactions: edited }
    }

    case 'DELETE_TRANSACTION': {
      const filtered = state.transactions.filter((t) => t.id !== action.payload)
      localStorage.setItem('finance_transactions', JSON.stringify(filtered))
      return { ...state, transactions: filtered }
    }

    case 'SET_ROLE':
      localStorage.setItem('finance_role', action.payload)
      return { ...state, role: action.payload }

    case 'TOGGLE_THEME': {
      const newTheme = state.theme === 'light' ? 'dark' : 'light'
      localStorage.setItem('finance_theme', newTheme)
      return { ...state, theme: newTheme }
    }

    case 'SET_VIEW':
      return { ...state, activeView: action.payload }

    case 'SET_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.payload } }

    case 'RESET_FILTERS':
      return { ...state, filters: initialState.filters }

    case 'SET_LOADING':
      return { ...state, loading: action.payload }

    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Load transactions from mock API on mount
  useEffect(() => {
    fetchTransactions().then((data) => {
      dispatch({ type: 'SET_TRANSACTIONS', payload: data })
    })
  }, [])

  // Apply theme class to document
  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.theme === 'dark')
  }, [state.theme])

  const getFilteredTransactions = useCallback(() => {
    let result = [...state.transactions]
    const { search, type, category, dateFrom, dateTo, sortBy, sortOrder } = state.filters

    if (search) {
      const q = search.toLowerCase()
      result = result.filter(
        (t) =>
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      )
    }

    if (type !== 'all') {
      result = result.filter((t) => t.type === type)
    }

    if (category !== 'all') {
      result = result.filter((t) => t.category === category)
    }

    if (dateFrom) {
      result = result.filter((t) => t.date >= dateFrom)
    }

    if (dateTo) {
      result = result.filter((t) => t.date <= dateTo)
    }

    result.sort((a, b) => {
      let cmp = 0
      if (sortBy === 'date') cmp = a.date.localeCompare(b.date)
      else if (sortBy === 'amount') cmp = a.amount - b.amount
      else if (sortBy === 'category') cmp = a.category.localeCompare(b.category)
      return sortOrder === 'asc' ? cmp : -cmp
    })

    return result
  }, [state.transactions, state.filters])

  return (
    <AppContext.Provider value={{ state, dispatch, getFilteredTransactions }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp must be used within AppProvider')
  return context
}
