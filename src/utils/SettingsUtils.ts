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
  const keys: string[] = user
    ? Object.keys(user).filter((element) => element.includes('church_teaching'))
    : []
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
):
  | 'No Church teachings'
  | 'Some Church teachings'
  | 'Most Church teachings'
  | 'All Church teachings' => {
  if (user?.church_teaching_none) {
    return 'No Church teachings'
  }

  const keys: string[] = Object.keys(user).filter(
    (element) =>
      element.includes('church_teaching') &&
      element != 'church_teaching_visible' &&
      user[element] == true
  )

  if (keys.length == 6) {
    return 'All Church teachings'
  } else if (keys.length > 3 && keys.length < 6) {
    return 'Most Church teachings'
  } else {
    return 'Some Church teachings'
  }
}
