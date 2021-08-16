import { ReactNode } from 'react'

export type SignUpTemplateProps = {
  children: ReactNode
  disabled?: boolean
  onNextPress?: () => void
  title?: string
  loading?: boolean
  closeIcon?: boolean
}
