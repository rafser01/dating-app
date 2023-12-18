export const formatDate = (inputDate: Date | 'string') => {
  const options = { year: 'numeric', month: 'short', day: 'numeric' }
  const formattedDate = new Date(inputDate).toLocaleString('en-US', options)
  return formattedDate
}
