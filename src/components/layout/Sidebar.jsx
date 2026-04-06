import { motion, AnimatePresence } from 'framer-motion'
import { LayoutDashboard, ArrowLeftRight, Lightbulb } from 'lucide-react'
import { useApp } from '../../context/AppContext'

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'insights', label: 'Insights', icon: Lightbulb },
]

export default function Sidebar({ open, onClose }) {
  const { state, dispatch } = useApp()

  const handleNav = (view) => {
    dispatch({ type: 'SET_VIEW', payload: view })
    onClose()
  }

  const navContent = (
    <nav className="flex flex-col gap-1 p-3">
      {navItems.map((item) => {
        const active = state.activeView === item.id
        return (
          <button
            key={item.id}
            onClick={() => handleNav(item.id)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
              active
                ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                : 'text-gray-600 dark:text-dark-muted hover:bg-gray-50 dark:hover:bg-dark-card hover:text-gray-900 dark:hover:text-dark-text'
            }`}
          >
            <item.icon className="w-5 h-5" />
            {item.label}
            {active && (
              <motion.div
                layoutId="activeNav"
                className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-500"
              />
            )}
          </button>
        )
      })}
    </nav>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:w-56 flex-col border-r border-gray-200 dark:border-dark-border bg-white dark:bg-dark-bg min-h-[calc(100vh-4rem)]">
        <div className="pt-4">{navContent}</div>
      </aside>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-40 lg:hidden"
              onClick={onClose}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed left-0 top-16 bottom-0 w-64 bg-white dark:bg-dark-bg border-r border-gray-200 dark:border-dark-border z-50 lg:hidden"
            >
              <div className="pt-2">{navContent}</div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
