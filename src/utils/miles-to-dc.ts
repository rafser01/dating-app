import { TUser } from '../fetchers/users.types'

export const calculateMilesAwayToDC = (authUser: TUser) => {
  const lat1 = authUser.latitude ? parseFloat(authUser.latitude) : undefined
  const lon1 = authUser.longitude ? parseFloat(authUser.longitude) : undefined
  const DC = {
    lat: '38.9072',
    long: '77.0369',
  }
  const latDC = DC.lat ? parseFloat(DC.lat) : undefined
  const lonDC = DC.long ? parseFloat(DC.long) : undefined

  if (!lat1 || !lon1 || !latDC || !lonDC) {
    return null
  }

  if (lat1 == latDC && lon1 == lonDC) {
    return 0
  }

  const radlat1 = (Math.PI * lat1) / 180
  const radlatDC = (Math.PI * latDC) / 180
  const theta = lon1 - lonDC
  const radtheta = (Math.PI * theta) / 180
  let dist =
    Math.sin(radlat1) * Math.sin(radlatDC) +
    Math.cos(radlat1) * Math.cos(radlatDC) * Math.cos(radtheta)
  if (dist > 1) {
    dist = 1
  }
  dist = Math.acos(dist)
  dist = (dist * 180) / Math.PI
  dist = dist * 60 * 1.1515

  return dist
}
