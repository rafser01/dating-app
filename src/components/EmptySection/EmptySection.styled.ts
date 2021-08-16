import { Image, View } from 'react-native'
import styled from 'styled-components'
import Text from '../Text'

export const EmptySectionContainer = styled(View)`
  justify-content: center;
  align-items: center;
`
export const EmptySectionImageContainer = styled(View)``

export const EmptySectionImage = styled(Image)<{ size: number }>`
  resize-mode: center;
  width: ${({ size }) => `${size}px`};
  height: ${({ size }) => `${size}px`};
`

export const EmptySectionMessageContainer = styled(View)`
  margin: 8%;
`
export const EmptySectionMessage = styled(Text)`
  font-size: 18px;
`
