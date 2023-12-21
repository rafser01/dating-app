export const timeStringWithoutLeadingZero = (timeString: string) => {
  return timeString.replace(/^0(?:0:0?)?/, '')
}
