export default function EmptyState({ title = 'No data found', message = 'Try adjusting your filters or add new transactions.' }) {
  return (
    <div className="text-center py-8 text-[var(--color-text-tertiary)] dark:text-[var(--color-dark-text-tertiary)] text-[13px]">
      <p>{title}</p>
      <p className="mt-1">{message}</p>
    </div>
  )
}
