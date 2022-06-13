import styled from 'styled-components/native'
import { View, Image } from 'react-native'
import { Divider } from 'react-native-paper'
import { Text } from '../../components'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'

const DISCOVER_MARGIN = SCREEN_WIDTH * 0.1

export const DiscoverContainer = styled(View)`
  position: relative;
  flex: 1;
`

export const DiscoverTitle = styled(Text)`
  font-size: 25px;
  margin-top: ${SCREEN_HEIGHT * 0.05}px;
  margin-left: ${DISCOVER_MARGIN}px;
`

export const DiscoverDivider = styled(Divider)`
  margin-top: ${SCREEN_HEIGHT * 0.025}px;
  margin-left: ${DISCOVER_MARGIN}px;
`

export const DiscoverPreference = styled.TouchableOpacity`
  margin-top: 20px;
  margin-right: 15px;
`

export const DiscoverPreferenceIcon = styled(Image)`
  width: 25px;
  height: 25px;
  top: -10px;
`

export const ReportIcon = styled(Image)`
  width: 25px;
  height: 25px;
  resize-mode: contain;
  top: -10px;
`

export const DiscoverContentTitle = styled.View`
  padding: 0px ${DISCOVER_MARGIN}px;
`

export const DiscoverContent = styled.View`
  justify-content: center;
  align-items: center;
`

export const DiscoverEmptyContainer = styled.View`
  height: ${SCREEN_HEIGHT * 0.65}px;
`

export const DiscoverDislikeContainer = styled(View)`
  margin-bottom: 12%;
  position: absolute;
  left: 5%;
  bottom: 12.5%;
`
export const DiscoverHeaderContainer = styled(View)`
  position: absolute;
  top: 0;
`

export const DiscoverProfileContainer = styled(View)`
  margin-top: -10%;
`

export const DiscoverLoader = styled.View`
  position: absolute;
  margin-top: 50%;
  margin-left: 28%;
`
