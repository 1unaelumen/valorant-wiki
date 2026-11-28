export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-700 py-6 text-center text-sm text-gray-400">
      <p>
        Data from{' '}
        <a href="https://valorant-api.com" target="_blank" rel="noreferrer" className="text-red-400 hover:underline">
          valorant-api.com
        </a>{' '}
        · SE 3355 Midterm Project
      </p>
      <p className="mt-1 text-xs">Fan project, not affiliated with Riot Games.</p>
    </footer>
  )
}
