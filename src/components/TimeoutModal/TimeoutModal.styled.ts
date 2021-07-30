import styled from 'styled-components'
import { Modal } from 'react-native-paper'
import { View, Image } from 'react-native'
import { SCREEN_WIDTH } from '../../constants/layout'

const TIMEOUT_MODAL_MARGIN = SCREEN_WIDTH * 0.35

export const TimeoutModalContainer = styled(Modal)`
  align-items: center;
  justify-content: flex-start;
  background: white;
`

export const TimeoutModalIconContainer = styled(View)`
  margin-top: ${TIMEOUT_MODAL_MARGIN}px;
`

export const TimeoutModalIcon = styled(Image)<{
  width: number
  height: number
}>`
  width: ${({ width }) => `${width}px`};
  height: ${({ height }) => `${height}px`};
`
