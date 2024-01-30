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
export type DELETE_REASON_IN_A_RELATION_SHIP =
  | 'gather'
  | 'outside_gather'
  | 'prefer_not_to_say'
