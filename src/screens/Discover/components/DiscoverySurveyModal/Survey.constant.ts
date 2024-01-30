export const HOW_TO_REACH_SURVEY_LIST = [
  {
    id: '1',
    title: 'Word of mouth (family, friend, etc.)',
    checked: false,
    key: 'word_of_mouth',
  },
  {
    id: '2',
    title: `An ad online (Google, Facebook, Instagram)`,
    checked: false,
    key: 'advertisement',
  },
  {
    id: '3',
    title: `It was a search result (online, app store)`,
    checked: false,
    key: 'search_result',
  },
  {
    id: '4',
    title: "From an org I'm part of or follow",
    checked: false,
    key: 'organization',
  },
  {
    id: '5',
    title: 'Gather contacted me (email, DM, etc.)',
    checked: false,
    key: 'gather_contacted',
  },
  {
    id: '6',
    title: 'Other',
    checked: false,
    key: 'other',
  },
]

export const KEY_NUMBER_OF_LIKES = (phoneNumber: string) =>
  `${phoneNumber}_NUMBER_OF_LIKES_SENT`
export const IS_SURVEY_SKIPPED = (phoneNumber: string) =>
  `${phoneNumber}_IS_SURVEY_SKIPPED`
