import { ModalProps } from 'react-native'

export type PauseAccountModalProps = ModalProps & {
  visible: boolean
  onCloseModal: () => void
  onCancelPress?: () => void
}
