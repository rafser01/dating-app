import styled from 'styled-components/native'
import { View } from 'react-native'
import { Divider, Modal, Text, IconButton } from 'react-native-paper'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'

export const PREFERENCE_MODAL_MARGIN = SCREEN_WIDTH * 0.1

export const ModalPreference = styled(Modal)`
  justify-content: flex-start;
  background: white;
`

export const ModalPreferenceContainerSubtitle = styled(View)`
  padding: 0px 20px;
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
  right: 20px;
  align-self: flex-end;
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
