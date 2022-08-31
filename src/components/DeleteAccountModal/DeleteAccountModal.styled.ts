import { TouchableOpacity, View, Text as RNText } from 'react-native'
import { Modal } from 'react-native-paper'
import styled from 'styled-components'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { Text } from '../../components'
import { typography } from '../../theme/typography'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'
import FastImage from 'react-native-fast-image'

const MARGIN_X_MODAL = SCREEN_WIDTH * 0.05
const MARGIN_Y_MODAL = SCREEN_HEIGHT * (IS_BIG_SCREEN ? 0.23 : 0.15)
const IMAGE_SIZE = SCREEN_WIDTH * 0.6

export const DeleteAccountModalContent = styled(Modal)`
  justify-content: flex-start;
  background: white;
  border-radius: 15px;
  min-height: 480px;
  max-height: 500px;
  margin: ${MARGIN_Y_MODAL}px ${MARGIN_X_MODAL}px;
`

export const DeleteAccountImageContainer = styled(View)`
  margin-top: 25px;
  align-items: center;
`

export const DeleteAccountImage = styled(FastImage)`
  width: ${IMAGE_SIZE}px;
  height: ${IMAGE_SIZE}px;
`

export const DeleteAccountModalContentContainer = styled(View)`
  margin-left: 30px;
`
export const DeleteAccountModalButtonContainer = styled(TouchableOpacity)`
  margin-top: 35px;
  width: 50%;
`
export const DeleteAccountTitle = styled(Text)`
  font-size: 28px;
  font-family: ${typography.alata};
`
export const DeleteAccountParagraph = styled(Text)`
  margin-top: 15px;
  font-size: 16px;
  color: ${({ theme }) => theme.colors.bold};
  font-family: ${typography.system};
  padding-right: 20px;
`
export const DeleteAccountModalCloseModal = styled(TouchableOpacity)`
  align-self: center;
  margin-top: 70px;
`
export const DeleteAccountModalCloseText = styled(RNText)`
  font-weight: bold;
  margin-top: 10px;
`
