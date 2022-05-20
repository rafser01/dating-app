import styled from 'styled-components/native'
import { View, Modal } from 'react-native'
import { Divider, Text, IconButton } from 'react-native-paper'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { scale } from '../../utils/media'

export const PREFERENCE_MODAL_MARGIN = SCREEN_WIDTH * 0.1

export const ModalPreference = styled(Modal)`
  justify-content: flex-start;
  background: white;
`

export const ModalPreferenceContainerSubtitle = styled(View)`
  padding: 0px 0px;
`

export const ModalPreferenceHeader = styled(View)`
  align-items: center;
  justify-content: center;
  flex-direction: row;
  position: relative;
  border-bottom-width: 1px;
  border-bottom-color: ${({ theme }) => theme.colors.divider};
`
export const ModalPreferenceTitle = styled(Text)`
  padding: 15px 0;
  font-size: 18px;
`
export const ModalPreferenceCloseIcon = styled(IconButton).attrs({
  icon: 'close',
  color: 'black',
  size: 24,
})`
  position: absolute;
  top: 5px;
  left: 20px;
  align-self: flex-start;
`

export const ModalPreferenceDivider = styled(Divider)`
  margin-top: ${PREFERENCE_MODAL_MARGIN}px;
`

export const ModalPreferenceSubtitle = styled(Text)`
  font-size: 20px;
  margin-top: ${SCREEN_HEIGHT * 0.05}px;
`

export const ModalPreferenceContentDivider = styled(Divider)`
  margin-top: ${SCREEN_HEIGHT * 0.025}px;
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
  width: 100%;
`
export const SliderSectionGroup = styled(View)`
  background-color: white;
  border-radius: ${scale(20)}px;
  padding-left: ${scale(20)}px;
  padding-right: ${scale(20)}px;
  padding-top: ${scale(20)}px;
  padding-bottom: ${scale(10)}px;
  justify-content: flex-start;
  align-items: center;
  margin-left: ${scale(15)}px;
  margin-right: ${scale(15)}px;
  border-width: ${scale(2)}px;
  border-color: #cdcdcd;
  margin-bottom: ${scale(15)}px;
`
