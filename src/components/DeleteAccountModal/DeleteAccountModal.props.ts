import { ModalProps } from 'react-native'

export type DeleteAccountModalProps = ModalProps & {
  visible: boolean
  onCloseModal: (redirect: boolean) => void
}
