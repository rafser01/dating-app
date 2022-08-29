import { Image } from 'react-native'
import styled from 'styled-components/native'
import { Text } from '../../../components'
import { scale } from '../../../utils/media'

export const MessageHeaderContainer = styled.View`
  background-color: ${({ theme }) => theme.colors.background};
`

export const MessageHeaderWrapper = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-horizontal: ${scale(20)}px;
  margin-top: ${scale(50)}px;
`

export const ImageWrapper = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
`

export const MessageHeaderTitle = styled(Text)`
  margin-left: ${scale(10)}px;
  margin-bottom: ${scale(3)}px;
  font-size: ${scale(24)}px;
`

export const MessageHeaderIcon = styled.Image`
  height: ${scale(18)}px;
  width: ${scale(18)}px;
`

export const MessageReportIcon = styled(Image)`
  height: ${scale(25)}px;
  width: ${scale(25)}px;
  resize-mode: center;
`
