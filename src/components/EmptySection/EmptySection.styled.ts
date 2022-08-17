import { View } from 'react-native'
import styled from 'styled-components'
import Text from '../Text'
import FastImage from 'react-native-fast-image'

export const EmptySectionContainer = styled(View)`
  justify-content: center;
  align-items: center;
`
export const EmptySectionImageContainer = styled(View)``

export const EmptySectionImage = styled(FastImage)<{ size: number }>`
  width: ${({ size }) => `${size}px`};
  height: ${({ size }) => `${size}px`};
`

export const EmptySectionMessageContainer = styled(View)`
  margin: 8%;
`
export const EmptySectionMessage = styled(Text)`
  font-size: 18px;
`
