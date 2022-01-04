import { ReactNode } from 'react'

export type SignUpTemplateProps = {
  children: ReactNode
  disabled?: boolean
  onNextPress?: () => void
  title?: string
  subtext?: string
  icon?: any
  loading?: boolean
  closeIcon?: boolean
}
