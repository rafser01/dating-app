import styled from 'styled-components'
import { View } from 'react-native'
import { Text } from '../../../components'
import { SafeAreaView } from 'react-native-safe-area-context'

export const LikeHeaderSafeView = styled(SafeAreaView)`
  background: ${({ theme }) => theme.colors.background};
`

export const LikeHeaderContainer = styled(View)`
  background: ${({ theme }) => theme.colors.background};
`

export const LikeHeaderTitle = styled(Text)`
  font-size: 34px;
  margin: 10%;
`
