import styled from 'styled-components/native'
import { Image, View } from 'react-native'
import { Divider, Modal, Text } from 'react-native-paper'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'

export const PREFERENCE_MODAL_MARGIN = SCREEN_WIDTH * 0.1

export const ModalPreference = styled(Modal)`
  justify-content: flex-start;
  background: white;
`

export const ModalPreferenceHeader = styled(View)`
  align-items: center;
  justify-content: center;
  flex-direction: row;
  position: relative;
`
export const ModalPreferenceTitle = styled(Text)`
  padding: 20px 0;
  font-size: 25px;
`
export const ModalPreferenceClose = styled.TouchableOpacity`
  position: absolute;
  top: 20px;
  right: 20px;
`

export const ModalPreferenceCloseIcon = styled(Image)`
  width: 15px;
  height: 15px;
`

export const ModalPreferenceDivider = styled(Divider)`
  margin-top: ${PREFERENCE_MODAL_MARGIN}px;
`

export const ModalPreferenceSubtitle = styled(Text)`
  font-size: 25px;
  margin-top: ${SCREEN_HEIGHT * 0.05}px;
  margin-left: ${PREFERENCE_MODAL_MARGIN}px;
`

export const ModalPreferenceContentDivider = styled(Divider)`
  margin-top: ${SCREEN_HEIGHT * 0.025}px;
  margin-left: ${PREFERENCE_MODAL_MARGIN}px;
`

export const ModalPreferenceLabel = styled(Text)<{ left: number }>`
  position: absolute;
  left: ${({ left }) => left + 30}px;
  top: -15px;
`

export const ModalPreferenceSliderTitle = styled(Text)<{ left: number }>`
  width: 50px;
  margin-top: 20px;
  text-align: center;
  left: ${({ left }) => left}px;
`

export const ModalPreferenceSliderContainer = styled(View)`
  justify-content: center;
  width: 85%;
  margin-left: ${PREFERENCE_MODAL_MARGIN}px;
`
