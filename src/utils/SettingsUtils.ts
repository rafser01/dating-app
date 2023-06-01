import { DATING_INTENTIONS } from '../constants/SettingsConstant'
import { TUser } from '../fetchers/users.types'
import { translate } from '../i18n'

export const extractChurchTeachings = (user: TUser): { label?: string } => {
  const keys: string[] = Object.keys(user).filter((element) =>
    element.includes('church_teaching')
  )
  const selectedValue = {}
  keys.forEach((item) => {
    if (item != 'church_teaching_visible') {
      if (user[item]) {
        selectedValue['key'] = item
        selectedValue['label'] = translate(`settings.${item}`)
      }
    }
  })

  return selectedValue
}
export const extractChurchTeachingsKey = (
  user: TUser,
  label: string
): { key: string; unSelectedItems: string[] } => {
  const keys: string[] = Object.keys(user).filter((element) =>
    element.includes('church_teaching')
  )
  const selectedValue = { key: '', unSelectedItems: [] }
  const unSelectedItems: string[] = []
  keys.forEach((item) => {
    if (item != 'church_teaching_visible') {
      if (translate(`settings.${item}`) == label) {
        selectedValue['key'] = item
      } else {
        unSelectedItems.push(item)
      }
    }
  })
  selectedValue['unSelectedItems'] = [...unSelectedItems]
  return selectedValue
}

export const getDatingIntention = (
  intention: typeof DATING_INTENTIONS[number]
) => {
  return translate(`signupGoToMass.${intention}`) || translate(`common.none`)
}

export const getChurchTeachingLabel = (
  user: TUser
): 'None' | 'Some' | 'Most' | 'All' => {
  if (user?.church_teaching_none) {
    return 'None'
  }

  const keys: string[] = Object.keys(user).filter(
    (element) =>
      element.includes('church_teaching') &&
      element != 'church_teaching_visible' &&
      user[element] == true
  )

  if (keys.length == 6) {
    return 'All'
  } else if (keys.length > 3 && keys.length < 6) {
    return 'Most'
  } else {
    return 'Some'
  }
}

export const formatDOBto_iso8601 = (birthdate: Date) =>
  `${birthdate.getFullYear()}-${
    birthdate.getMonth() + 1
  }-${birthdate.getDate()}`
