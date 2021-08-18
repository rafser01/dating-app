import styled from 'styled-components/native'
import { Modal, View } from 'react-native'
import Text from '../../components/Text'
import { IconButton } from 'react-native-paper'
import { SCREEN_HEIGHT } from '../../constants/layout'

export const AccountModalContent = styled(Modal)`
  justify-content: flex-start;
  background-color: white;
`
export const AccountModalContainer = styled.View`
  position: relative;
  height: ${SCREEN_HEIGHT}px;
`
export const AccountModalHeader = styled(View)`
  align-items: center;
  justify-content: center;
  flex-direction: row;
  position: relative;
  border-bottom-width: 1px;
  border-bottom-color: ${({ theme }) => theme.colors.divider};
`
export const AccountModalTitle = styled(Text).attrs(() => ({
  size: 25,
}))`
  padding: 15px 0;
`
export const AccountModalCloseIcon = styled(IconButton).attrs({
  icon: 'close',
  color: 'black',
  size: 24,
})`
  position: absolute;
  top: 15px;
  right: 20px;
  align-self: flex-end;
`
export const AccountModalBody = styled.View`
  padding: 0 0 0 20px;
`
export const AccountModalSubHeader = styled(Text).attrs(() => ({
  size: 16,
  color: 'paragraph',
}))<{ tall?: boolean }>`
  padding: ${({ tall }) => (tall ? '48px 0 10px' : '14px 0 10px')}
  background-color: ${({ theme }) => theme.colors.backgroundGray};
`
export const AccountModalText = styled(Text).attrs(({ color }) => ({
  size: 16,
  color: color ? color : 'font',
}))`
  padding: 16px 0;
  background-color: ${({ theme }) => theme.colors.backgroundGray};
`
export const AccountModalAction = styled.TouchableOpacity<{ center?: boolean }>`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: ${({ center }) => (center ? 'center' : 'space-between')};
`
export const AccountModalLogOut = styled.View`
  position: absolute;
  bottom: ${SCREEN_HEIGHT * 0.15}px;
  left: 0;
  right: 0;
`

export const AccountModalRemoveContainer = styled.View`
  margin-top: 15px;
`
