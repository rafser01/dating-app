import { ModalProps } from 'react-native'

export type AccountModalProps = ModalProps & {
  visible: boolean
  userNumber: string
}
