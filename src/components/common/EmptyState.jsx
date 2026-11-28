/** Shown when a search / filter returns no results */
export default function EmptyState({ title = 'No results found.', action }) {
  return (
    <div className="py-12 text-center text-gray-400">
      <p>{title}</p>
      {action && <div className="mt-3">{action}</div>}
    </div>
  )
}
