import styled from 'styled-components/native'
import { SCREEN_WIDTH } from '../../../constants/layout'
import { Text } from '../../../components'
import { Image } from 'react-native'

export const MessageHeaderContainer = styled.SafeAreaView`
  background-color: ${({ theme }) => theme.colors.background};
`

export const MessageHeaderContent = styled.TouchableOpacity`
  flex-direction: row;
  padding-top: 20px;
  padding-bottom: 5px;
  padding-horizontal: ${SCREEN_WIDTH * 0.035}px;
  align-items: center;
`

export const MessageHeaderTitle = styled(Text)`
  margin-left: 15px;
  font-size: 23px;
`

export const MessageHeaderIcon = styled(Image)`
  height: 18px;
  width: 18px;
`

export const MessageReportIcon = styled(Image)`
  height: 18px;
  width: 18px;
  resize-mode: center;
`
