export const FAVORITES_STORAGE_KEY = 'gta-hub:favorites:v1'
export const GUIDE_PROGRESS_STORAGE_KEY = 'gta-hub:guide-progress:v1'

const favoriteTypes = new Set(['vehicle', 'weapon', 'character'])

export function isValidFavorites(value) {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        item &&
        typeof item === 'object' &&
        favoriteTypes.has(item.type) &&
        typeof item.id === 'string',
    )
  )
}

export function isFavorite(favorites, type, id) {
  return favorites.some((item) => item.type === type && item.id === id)
}

export function isValidGuideProgress(value) {
  return (
    value !== null &&
    typeof value === 'object' &&
    !Array.isArray(value) &&
    Object.values(value).every(
      (stepIds) => Array.isArray(stepIds) && stepIds.every((stepId) => typeof stepId === 'string'),
    )
  )
}
