import { ModalProps } from 'react-native'

export type DisableNotificationsModalProps = ModalProps & {
  visible: boolean
  onClose: (isReload: boolean) => void
  onOk: () => void
  notNowAction: () => void
}
