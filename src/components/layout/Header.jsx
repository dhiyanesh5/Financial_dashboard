import { motion } from 'framer-motion'
import { Sun, Moon, FileJson, FileSpreadsheet } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { exportToCSV, exportToJSON } from '../../utils/export'

export default function Header() {
  const { state, dispatch, getFilteredTransactions } = useApp()
  const { role, theme } = state

  return (
    <header className="topbar">
      {/* Left: Title + date */}
      <div>
        <h1 className="text-[26px] font-medium text-[var(--color-text-primary)] dark:text-[var(--color-dark-text-primary)]">
          Finance Dashboard
        </h1>
        <p className="text-[13px] text-[var(--color-text-secondary)] dark:text-[var(--color-dark-text-secondary)] mt-0.5">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {/* Right: Controls */}
      <div className="flex items-center gap-2.5 flex-wrap">
        <span className={`text-[12px] font-medium px-2.5 py-1 rounded-md ${
          role === 'admin'
            ? 'bg-[#E6F1FB] text-[#0C447C] dark:bg-[var(--color-accent)]/20 dark:text-blue-300'
            : 'bg-[#EAF3DE] text-[#3B6D11] dark:bg-green-900/30 dark:text-green-300'
        }`}>
          {role === 'admin' ? 'Admin' : 'Viewer'}
        </span>

        <select
          value={role}
          onChange={(e) => dispatch({ type: 'SET_ROLE', payload: e.target.value })}
          className="dash-input"
        >
          <option value="admin">Admin</option>
          <option value="viewer">Viewer</option>
        </select>

        <button onClick={() => exportToCSV(getFilteredTransactions())} className="dash-btn flex items-center gap-1.5">
          <FileSpreadsheet className="w-3.5 h-3.5 text-[var(--color-text-secondary)] dark:text-[var(--color-dark-text-secondary)]" />
          CSV
        </button>

        <button onClick={() => exportToJSON(getFilteredTransactions())} className="dash-btn flex items-center gap-1.5">
          <FileJson className="w-3.5 h-3.5 text-[var(--color-text-secondary)] dark:text-[var(--color-dark-text-secondary)]" />
          JSON
        </button>

        <motion.button whileTap={{ scale: 0.92 }} onClick={() => dispatch({ type: 'TOGGLE_THEME' })} className="dash-btn flex items-center gap-1.5">
          {theme === 'light' ? <Moon className="w-3.5 h-3.5 text-[var(--color-text-secondary)] dark:text-[var(--color-dark-text-secondary)]" /> : <Sun className="w-3.5 h-3.5 text-yellow-400" />}
          {theme === 'light' ? 'Dark' : 'Light'}
        </motion.button>
      </div>
    </header>
  )
}