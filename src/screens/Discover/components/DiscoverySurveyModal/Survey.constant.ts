export const HOW_TO_REACH_SURVEY_LIST = [
  {
    id: '1',
    title: 'Word of mouth (family, friend, etc.)',
    checked: false,
  },
  {
    id: '2',
    title: `An ad online (Google, Facebook, Instagram)`,
    checked: false,
  },
  {
    id: '3',
    title: `It was a search result (online, app store)`,
    checked: false,
  },
  {
    id: '4',
    title: 'From an org I\'m part of or follow',
    checked: false,
  },
  {
    id: '5',
    title: 'Gather contacted me (email, DM, etc.)',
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
export const IS_SURVEY_SKIPPED = (phoneNumber: string) =>
  `${phoneNumber}_IS_SURVEY_SKIPPED`
