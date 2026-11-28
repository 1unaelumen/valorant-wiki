/**
 * Shows a stat as a label, value and a simple progress bar.
 * `highlight` makes it red (used on the Compare page for the better value).
 */
export default function StatBar({ label, value, max, suffix = '', highlight = false }) {
  const numeric = typeof value === 'number' ? value : 0
  const percent = max ? Math.min(100, (numeric / max) * 100) : 0
  const text = typeof value === 'number' ? `${Number(value.toFixed(2))}${suffix}` : '-'

  return (
    <div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-400">{label}</span>
        <span className={highlight ? 'font-semibold text-red-400' : ''}>{text}</span>
      </div>
      <div className="mt-1 h-2 rounded bg-gray-700">
        <div className={`h-2 rounded ${highlight ? 'bg-red-500' : 'bg-gray-400'}`} style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}
