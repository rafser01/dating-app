import { ReactNode } from 'react'

export type DiscoverHeaderProps = {
  title: string

  renderIcon?: ReactNode
  iconProps?: {
    icon: string
    color?: string
    onPress?: () => void
  }

  remove?: boolean
  scrolled: boolean
  name?: string | null
  setHeaderComponentHeight: (v: number) => void
  headerComponentHeight: number
}
