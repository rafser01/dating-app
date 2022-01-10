import { TextInputProps } from 'react-native'
import { MarginProps } from '../Margin/Margin.props'

export type InputProps = TextInputProps &
  MarginProps & {
    fullWidth?: boolean
  }
