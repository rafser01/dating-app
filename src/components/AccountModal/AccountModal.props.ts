import { ModalProps } from 'react-native'

export type AccountModalProps = ModalProps & {
  visible: boolean
  expandEmailSettings: boolean
}
export type DELETE_REASON =
  | 'met_someone'
  | 'need_break'
  | 'not_happy_with_gather'
  | 'prefer_not_to_say'
