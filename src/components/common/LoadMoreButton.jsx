/** "Load more" button for client-side pagination */
export default function LoadMoreButton({ shown, total, onClick }) {
  if (shown >= total) return null

  return (
    <div className="mt-6 text-center">
      <button onClick={onClick} className="rounded bg-red-500 px-5 py-2 text-white hover:bg-red-600">
        Load more
      </button>
      <p className="mt-1 text-sm text-gray-400">
        Showing {shown} of {total}
      </p>
    </div>
  )
}
