import { View } from 'react-native'
import styled from 'styled-components'
import { SCREEN_WIDTH } from '../../constants/layout'

export const ProfileContainer = styled(View)`
  flex: 1;
  justify-content: center;
  align-items: center;
`

export const ProfileInputContainer = styled(View)`
  background: white;
  width: ${SCREEN_WIDTH}px;
  padding-bottom: 40px;
`

export const ProfileCenteredText = styled(View)`
  flex: 1;
  justify-content: center;
  align-items: center;
`
