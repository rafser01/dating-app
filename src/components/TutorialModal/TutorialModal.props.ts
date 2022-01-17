export type TutorialModalProps = {
  onClose: () => void
  onOk: () => void
  visible: boolean
  ms?: number
  tutorial: string
  okText?: string
}
