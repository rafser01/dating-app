import { TouchableOpacityProps } from 'react-native'

export type HeartButtonProps = TouchableOpacityProps & {
  onPressed?: () => void
}
