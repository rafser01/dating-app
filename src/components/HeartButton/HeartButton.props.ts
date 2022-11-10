import { TouchableOpacityProps } from 'react-native'

export type HeartButtonProps = TouchableOpacityProps & {
  userId: string
  onPressed?: () => void
  disabled?: boolean
  hide?: boolean
}
