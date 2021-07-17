import styled from 'styled-components/native'
import { View, Image } from 'react-native'
import { Divider } from 'react-native-paper'
import { Text } from '../../components'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
 
const DISCOVER_MARGIN = SCREEN_WIDTH * 0.1

export const DiscoverContainer = styled(View)`
  position: relative;
`

export const DiscoverTitle = styled(Text)`
  font-size: 25px;
  margin-top: ${SCREEN_HEIGHT * 0.05}px;
  margin-left: ${DISCOVER_MARGIN}px;
`
export const DiscoverUserName = styled(Text)`
  margin-top: 10px;
  font-size: 20px;
`

export const DiscoverDivider = styled(Divider)`
  margin-top: ${SCREEN_HEIGHT * 0.025}px;
  margin-left: ${DISCOVER_MARGIN}px;
`

export const DiscoverPreference = styled.TouchableOpacity`
  margin-top: 10px;
  margin-right: 15px;
`

export const DiscoverPreferenceIcon = styled(Image)`
  width: 25px;
  height: 25px;
`

export const DiscoverContent = styled.View`
  display: flex;
  justify-content: center;
  align-items: center;
  height: ${SCREEN_HEIGHT * 0.7}px;
`

export const DiscoverDislikeContainer = styled(View)`
position: absolute;
left: 15px;
bottom: 0px;
`