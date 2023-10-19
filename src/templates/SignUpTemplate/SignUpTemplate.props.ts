import { ReactNode } from 'react'
import { TextStyle } from 'react-native'

export type SignUpTemplateProps = {
  children: ReactNode
  disabled?: boolean
  onNextPress?: () => void
  title?: string
  subtext?: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon?: any
  loading?: boolean
  closeIcon?: boolean
  titleStyle?: TextStyle
}
