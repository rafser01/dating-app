function getAge(birthday: Date) {
  const today = new Date()
  let years = today.getFullYear() - birthday.getFullYear()
  const months = today.getMonth() - birthday.getMonth()
  if (months === 0) {
    const gtDay = birthday.getDate() > today.getDate()
    if (gtDay) years = years - 1
  } else if (months < 0) {
    years = years - 1
  }
  return years
}

export default getAge
