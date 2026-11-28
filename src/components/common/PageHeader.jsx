/** Title + short description at the top of each listing page */
export default function PageHeader({ title, description, count }) {
  return (
    <div className="mb-6">
      <h1 className="text-3xl font-bold">
        {title}
        {typeof count === 'number' && <span className="ml-2 text-lg text-gray-400">({count})</span>}
      </h1>
      {description && <p className="mt-1 text-gray-400">{description}</p>}
    </div>
  )
}
