/**
 * Small helpers that turn raw API values into readable text.
 */

/** "EEquippableCategory::Rifle" -> "Rifle" */
export function weaponCategory(raw) {
  if (!raw) return 'Unknown'
  return raw.split('::').pop()
}

/** "EWallPenetrationDisplayType::Medium" -> "Medium" */
export function wallPenetration(raw) {
  if (!raw) return '—'
  return raw.split('::').pop()
}

/** Ability slot -> keyboard key shown in game */
const SLOT_KEYS = {
  Ability1: 'Q',
  Ability2: 'E',
  Grenade: 'C',
  Ultimate: 'X',
  Passive: 'P',
}
export function abilityKey(slot) {
  return SLOT_KEYS[slot] || '•'
}

/** Order abilities as C, Q, E, X, Passive (like the in-game HUD) */
const SLOT_ORDER = ['Grenade', 'Ability1', 'Ability2', 'Ultimate', 'Passive']
export function sortAbilities(abilities = []) {
  return [...abilities].sort(
    (a, b) => SLOT_ORDER.indexOf(a.slot) - SLOT_ORDER.indexOf(b.slot)
  )
}

/** Round a number to max `digits` decimals, without trailing zeros */
export function round(value, digits = 2) {
  if (value === null || value === undefined) return '—'
  return Number(value.toFixed(digits)).toString()
}
