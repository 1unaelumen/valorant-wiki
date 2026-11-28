/** Damage per body part at each range (from weapon.weaponStats.damageRanges) */
export default function DamageTable({ damageRanges = [] }) {
  if (!damageRanges.length) return null

  return (
    <table className="w-full border border-gray-700 text-left text-sm">
      <thead className="bg-gray-700">
        <tr>
          <th className="p-2">Range</th>
          <th className="p-2">Head</th>
          <th className="p-2">Body</th>
          <th className="p-2">Legs</th>
        </tr>
      </thead>
      <tbody>
        {damageRanges.map((range) => (
          <tr key={range.rangeStartMeters} className="border-t border-gray-700">
            <td className="p-2">
              {range.rangeStartMeters}-{range.rangeEndMeters} m
            </td>
            <td className="p-2">{Math.round(range.headDamage)}</td>
            <td className="p-2">{Math.round(range.bodyDamage)}</td>
            <td className="p-2">{Math.round(range.legDamage)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
