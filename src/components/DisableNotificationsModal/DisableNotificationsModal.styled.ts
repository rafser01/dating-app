import { View } from 'react-native'
import { Modal } from 'react-native-paper'
import styled from 'styled-components'
import FastImage from 'react-native-fast-image'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { Text } from '../../components'
import { typography } from '../../theme/typography'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'
import Button from '../Button'

const MARGIN_X_MODAL = SCREEN_WIDTH * 0.05
const MARGIN_Y_MODAL = SCREEN_HEIGHT * (IS_BIG_SCREEN ? 0.23 : 0.15)
const IMAGE_SIZE = SCREEN_WIDTH * 0.55

export const DisableNotificationsModalContent = styled(Modal)`
  justify-content: flex-start;
  background: white;
  border-radius: 15px;
  min-height: 480px;
  max-height: 500px;
  margin: ${MARGIN_Y_MODAL}px ${MARGIN_X_MODAL}px;
`

export const DisableNotificationsImageContainer = styled(View)`
  margin-top: 25px;
  align-items: center;
`

export const DisableNotificationsImage = styled(FastImage)`
  width: ${IMAGE_SIZE + 116}px;
  height: ${IMAGE_SIZE}px;
  left: -20px
`

export const DisableNotificationsTitle = styled(Text)`
  font-size: 28px;
  color: ${({ theme }) => theme.colors.primary};
  font-family: ${typography['poppins-medium']};
`
export const DisableNotificationsParagraph = styled(Text)`
  margin-top: 15px;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.bold};
  font-family: ${typography['poppins']};
  padding-right: 20px;
`

export const DisableNotificationsModalContentContainer = styled(View)`
  margin-left: 30px;
`
export const DisableNotificationsModalButtonContainer = styled(View)`
  margin-top: 45px;
  flex-direction: row;
  align-items: center;
  padding-horizontal: 20px;
`
export const ButtonWrapper = styled(Button)`
  
  padding-horizontal: 20px;
`
export const ButtonCancelWrapper = styled(Button)`
  flex: 1;
  margin-horizontal: 10px;
`
