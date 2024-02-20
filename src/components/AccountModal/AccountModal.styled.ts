import styled from 'styled-components/native'
import { Modal, StyleSheet, View } from 'react-native'
import { IconButton } from 'react-native-paper'

import Text from '../../components/Text'
import { palette, theme, typography } from '../../theme'

export const AccountModalContent = styled(Modal)`
  justify-content: flex-start;
  background-color: white;
`
export const AccountModalContainer = styled.View`
  position: relative;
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
  padding: 0 20px 0 20px;
  justify-content: center;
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
export const AccountModalLogOut = styled.View``

export const AccountModalRemoveContainer = styled.View`
  margin-top: 15px;
`

// export const ActivityIndicator = styled.ActivityIndicator`
//   position: absolute;
//   left: 0;
//   right: 0;
//   top: 0;
//   bottom: 0;
//   align-items: center;
//   justify-content: center;
//   z-index: 1;
// `

export const MembershipText = styled(Text)`
  font-size: 14px;
  color: #cecece;
  padding-bottom: 10px;
`

export const LegalText = styled(Text)`
  font-size: 15px;
  color: #000000;
  padding-bottom: 10px;
  padding-top: 10px;
  font-weight: 500;
`

export const MembershipDetailText = styled(Text)`
  font-size: 15px;
  color: #000000;
  padding-bottom: 10px;
  padding-top: 10px;
  font-weight: 500;
`
export const styles = StyleSheet.create({
  arrowIcon: {
    width: 16,
    height: 16,
    tintColor: theme.colors.tintBlack,
    alignSelf: 'center',
    marginRight: 10,
  },
  membershipBlockContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  accordianContainer: {
    paddingHorizontal: 0,
    backgroundColor: palette.white,
    fontFamily: typography['poppins-semibold'],
    fontSize: 25,
  },
  marginRight: {
    marginRight: 20,
  },
  marginTop: {
    marginTop: 10,
  },
  marginLeft: { marginLeft: -5 },
  modalHeader: {
    position: 'relative',
    borderBottomWidth: 1,
    borderBottomColor: palette.divider,
  },
  listItemTextStyle: {
    fontFamily: typography['poppins-medium'],
    fontSize: 14,
    color: palette.black,
  },
  listItemHeaderStyle: {
    fontFamily: typography['poppins-medium'],
    fontSize: 14,
    color: palette.black,
  },
  closeIcon: {
    position: 'absolute',
    alignSelf: 'flex-end',
    right: 20,
    top: 30,
  },
  closeImage: { width: 12, height: 12 },
  loader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: palette.gradientBgLight,
    opacity: 0.9,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  loader: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
})

export const LegalItem = styled.TouchableOpacity`
  flex-direction: row;
  justify-content: space-between;
`
