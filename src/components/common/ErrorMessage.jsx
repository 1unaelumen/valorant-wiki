/** Error box with an optional "Try again" button */
export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="my-10 mx-auto max-w-md rounded border border-red-500 bg-red-500/10 p-4 text-center">
      <p className="font-semibold text-red-400">Failed to load data</p>
      {message && <p className="mt-1 text-sm text-gray-400">{message}</p>}
      {onRetry && (
        <button onClick={onRetry} className="mt-3 rounded bg-red-500 px-4 py-1 text-white hover:bg-red-600">
          Try again
        </button>
      )}
    </div>
  )
}
