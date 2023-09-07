import { isSameWeek, startOfWeek } from 'date-fns'

export const isNewWeek = (storedDate: Date | null) => {
  if (!storedDate) {
    // If no date is stored, it's a new week
    return true
  }

  const storedWeekStartDate = new Date(storedDate)
  const currentWeekStartDate = startOfWeek(new Date(), { weekStartsOn: 1 })

  return !isSameWeek(storedWeekStartDate, currentWeekStartDate)
}
