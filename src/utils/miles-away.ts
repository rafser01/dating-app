import { TUser } from '../fetchers/users.types'

/**
 * Calculates distance between 2 users.
 * @param user1
 * @param user2
 * @returns -1 if either user doesn't have lat / lon
 */
export const calculateMilesAway = (user1: TUser, user2: TUser): number => {
  const lat1 = user1.latitude ? parseFloat(user1.latitude) : undefined
  const lon1 = user1.longitude ? parseFloat(user1.longitude) : undefined
  const lat2 = user2.latitude ? parseFloat(user2.latitude) : undefined
  const lon2 = user2.longitude ? parseFloat(user2.longitude) : undefined

  if (!lat1 || !lon1 || !lat2 || !lon2) {
    return -1
  }

  if (lat1 == lat2 && lon1 == lon2) {
    return 0
  }

  const radlat1 = (Math.PI * lat1) / 180
  const radlat2 = (Math.PI * lat2) / 180
  const theta = lon1 - lon2
  const radtheta = (Math.PI * theta) / 180
  let dist =
    Math.sin(radlat1) * Math.sin(radlat2) +
    Math.cos(radlat1) * Math.cos(radlat2) * Math.cos(radtheta)
  if (dist > 1) {
    dist = 1
  }
  dist = Math.acos(dist)
  dist = (dist * 180) / Math.PI
  dist = dist * 60 * 1.1515

  return dist
}
