import { ReactNode } from 'react'

export type TabHeaderProps = {
  title: string
  divider?: boolean
  renderIcon?: ReactNode
  iconProps?: {
    icon: string
    color?: string
    onPress?: () => void
  }
}
