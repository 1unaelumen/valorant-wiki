/**
 * Controlled search input.
 * Parent owns the value; this component only renders and reports changes.
 */
export default function SearchBar({ value, onChange, placeholder = 'Search...' }) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full sm:w-64 rounded border border-gray-600 bg-gray-800 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
    />
  )
}
