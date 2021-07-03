import { ReactNode } from 'react'
import { ViewProps } from 'react-native'

export type MarginProps = ViewProps & {
  children?: ReactNode
  mt?: string | number
  mb?: string | number
  ml?: string | number
  mr?: string | number
  mv?: string | number
  mh?: string | number
  m?: string | number
}
