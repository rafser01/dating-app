export type ErrorModalProps = {
  onClose: () => void
  onOk: () => void
  visible: boolean
  islikedPage: boolean
  ms?: number
  tutorial: string
  okText?: string
}
