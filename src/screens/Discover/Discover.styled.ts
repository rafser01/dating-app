import styled from 'styled-components/native'
import { View, Image } from 'react-native'
import { Divider } from 'react-native-paper'
import { Text } from '../../components'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { scale } from '../../utils/media'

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
export const DiscoverPreferenceContainer = styled.View`
  flex-direction: row;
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

export const DiscoverProfileContainer = styled(View)``

export const DiscoverLoader = styled.View`
  position: absolute;
  margin-top: 50%;
  margin-left: 28%;
`

export const UpgradeModalContainer = styled.View`
  background-color: #cecece90;
  height: ${scale(80)}px;
  width: 90%;
  justify-content: space-between;
  align-items: center;
  flex-direction: row;
  border-radius: ${scale(10)}px;
  padding-start: ${scale(8)}px;
  padding-end: ${scale(0)}px;
  margin-left: 20px;
  margin-right: 10px;
`

export const DiscoverImage = styled.Image`
  height: 50px;
  width: 50px;
  align-self: center;
`
