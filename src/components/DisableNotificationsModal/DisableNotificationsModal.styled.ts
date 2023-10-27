
import { Modal } from 'react-native-paper'
import styled from 'styled-components'
import FastImage from 'react-native-fast-image'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'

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

export const DisableNotificationsImage = styled(FastImage)`
  width: ${IMAGE_SIZE + 116}px;
  height: ${IMAGE_SIZE}px;
  left: -20px
`

export const ButtonWrapper = styled(Button)`
  padding-horizontal: 22px;
`