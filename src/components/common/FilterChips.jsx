/**
 * Row of buttons used as a single-select filter.
 *
 * @param options  [{ value, label }]
 * @param value    currently selected value ('' = All)
 * @param onChange called with the new value
 */
export default function FilterChips({ options, value, onChange, allLabel = 'All' }) {
  const all = [{ value: '', label: allLabel }, ...options]

  return (
    <div className="flex flex-wrap gap-2">
      {all.map((opt) => (
        <button
          key={opt.value || 'all'}
          onClick={() => onChange(opt.value)}
          className={`rounded px-3 py-1 text-sm ${
            opt.value === value ? 'bg-red-500 text-white' : 'bg-gray-700 text-gray-200 hover:bg-gray-600'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
