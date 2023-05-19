import { translate } from "../i18n"

export const DATING_INTENTIONS = [ 'MARRIAGE_SOONISH', 'MARRIAGE_NOT_IN_A_RUSH', 'LONG_TERM_RELATIONSHIP', 'CASUAL_DATES', 'FIGURING_IT_OUT', 'PREFER_NOT_TO_SAY' ] as const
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
  translate('settings.preferNotToSay')
]