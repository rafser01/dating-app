import { translate } from '../i18n'

export const DATING_INTENTIONS = [
  'DATING_TO_MARRY',
  'LONG_TERM_RELATIONSHIP',
  'CASUAL_DATES',
  'FIGURING_IT_OUT',
  'PREFER_NOT_TO_SAY',
] as const
export const ABOUT_ME_ENTITIES = [
  'work',
  'jobTitle',
  'school',
  'educationLevel',
  'massAttendance',
  'churchTeachings',
  'datingIntentions',
  'name',
  'age',
  'height',
  'location',
] as const

export const EDUCATION_LEVELS = [
  translate('settings.highSchool'),
  translate('settings.undergrad'),
  translate('settings.postgrad'),
  translate('settings.preferNotToSay'),
]

export const MASS_ATTENDANCE_LIST = [
  translate('signupGoToMass.daily'),
  translate('signupGoToMass.weekly'),
  translate('signupGoToMass.everyNowAndThen'),
  translate('signupGoToMass.majorHolidays'),
  translate('signupGoToMass.iamNotPracticing'),
  translate('signupGoToMass.iamNotCatholic'),
]

export const CHURCH_TEACHINGS = [
  translate('settings.church_teaching_gods_one_church'),
  translate('settings.church_teaching_christ_in_eucharist'),
  translate('settings.church_teaching_sex_within_marriage'),
  translate('settings.church_teaching_life_is_sacred'),
  translate('settings.church_teaching_respect_workers'),
  translate('settings.church_teaching_none'),
]

export const CHURCH_TEACHINGS_ATTRIBUTES = [
  'church_teaching_gods_one_church',
  'church_teaching_christ_in_eucharist',
  'church_teaching_sex_within_marriage',
  'church_teaching_life_is_sacred',
  'church_teaching_respect_workers',
  'noneOfTheAbove',
]
