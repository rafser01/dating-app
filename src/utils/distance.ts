import { STEPS } from '../constants/staticValue'

export const getClosest = (preference: { max_distance: number }) => {
  const goal = preference.max_distance
  const closest = STEPS.reduce(function (prev, curr) {
    return Math.abs(curr - goal) < Math.abs(prev - goal) ? curr : prev
  })
  return closest
}
