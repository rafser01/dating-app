export const HOW_TO_REACH_SURVEY_LIST = [
  {
    id: '1',
    title: 'Ad on social media',
    checked: false,
  },
  {
    id: '2',
    title: `Banner in my parish`,
    checked: false,
  },
  {
    id: '3',
    title: `Direct message on social media`,
    checked: false,
  },
  {
    id: '4',
    title: 'Email from Gather',
    checked: false,
  },
  {
    id: '5',
    title: 'Word of mouth, e.g. a friend',
    checked: false,
  },
  {
    id: '6',
    title: 'Other',
    checked: false,
  },
]

export const KEY_NUMBER_OF_LIKES = (phoneNumber: string) =>
  `${phoneNumber}_NUMBER_OF_LIKES_SENT`
export const IS_SURVEY_SUBMITTED = (phoneNumber: string) =>
  `${phoneNumber}_IS_SURVEY_SUBMITTED`
export const IS_SURVEY_SKIPPED = (phoneNumber: string) =>
  `${phoneNumber}_IS_SURVEY_SKIPPED`
