export const minHeight = 4 * 12 // 4 feet
export const maxHeight = 7 * 12 // 7 feet

export const generateRange = (
  min: number = minHeight,
  max: number = maxHeight
) => {
  const result: number[] = []

  for (let i = min; i <= max; i++) {
    result.push(i)
  }

  return result
}

export function convertToFeetAndInches(inches: number): string {
  const feet = Math.floor(inches / 12)
  const remainingInches = inches % 12

  const feetString = feet > 0 ? `${feet}'` : ''
  const inchesString = remainingInches > 0 ? `${remainingInches}''` : "0''"

  return `${feetString} ${inchesString}`.trim()
}
export function convertToFeetAndInchesForGeneralInfo(inches: number): string {
  const feet = Math.floor(inches / 12)
  const remainingInches = inches % 12

  const feetString = feet > 0 ? `${feet}’` : ''
  const inchesString = remainingInches > 0 ? `${remainingInches}` : '0'

  return `${feetString} ${inchesString}`.trim()
}
