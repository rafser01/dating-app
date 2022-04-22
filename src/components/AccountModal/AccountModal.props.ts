import { ModalProps } from 'react-native'

export type AccountModalProps = ModalProps & {
  visible: boolean
  expandEmailSettings: boolean
}
