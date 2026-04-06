import { motion } from 'framer-motion'

export default function LoadingSpinner({ message = 'Loading data...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <motion.div
        className="w-10 h-10 border-[3px] border-[var(--color-border)] dark:border-[var(--color-dark-border)] border-t-[var(--color-accent)] rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      />
      <p className="mt-4 text-[13px] text-[var(--color-text-tertiary)] dark:text-[var(--color-dark-text-tertiary)]">{message}</p>
    </div>
  )
}
