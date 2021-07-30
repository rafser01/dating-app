import { ImageSourcePropType } from "react-native";

export type TimeoutModalProps = {
  onClose: () => void
  visible: boolean
  icon?: ImageSourcePropType
  ms?: number
  width?: number
  height?: number
}
