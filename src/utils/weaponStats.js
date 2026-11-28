/**
 * Definitions of the weapon stats we display.
 * Shared by the Weapon detail page and the Compare page so the
 * labels, maximums and "which is better" logic live in one place.
 *
 * `max`           used to scale the stat bar
 * `higherIsBetter` used by the Compare page to highlight the winner
 */
export const WEAPON_STATS = [
  { key: 'fireRate', label: 'Fire rate', suffix: ' /s', max: 16, higherIsBetter: true },
  { key: 'magazineSize', label: 'Magazine', suffix: '', max: 100, higherIsBetter: true },
  { key: 'reloadTimeSeconds', label: 'Reload time', suffix: ' s', max: 5, higherIsBetter: false },
  { key: 'equipTimeSeconds', label: 'Equip time', suffix: ' s', max: 1.5, higherIsBetter: false },
  { key: 'firstBulletAccuracy', label: 'First bullet spread', suffix: '°', max: 5, higherIsBetter: false },
  { key: 'runSpeedMultiplier', label: 'Run speed', suffix: 'x', max: 1.2, higherIsBetter: true },
]

/** Damage for a body part at close range (first range bracket) */
export function closeRangeDamage(weapon, part = 'headDamage') {
  return weapon?.weaponStats?.damageRanges?.[0]?.[part] ?? null
}
