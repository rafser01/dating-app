import styled from 'styled-components/native'
import Text from '../../components/Text'
import { Color } from '../../theme/color'
import { scale } from '../../utils/media'

import { Platform, StyleSheet } from 'react-native'
import { palette, theme, typography } from '../../theme'
import { SCREEN_HEIGHT } from '../../constants'

export const SettingsContainer = styled.View`
  margin-top: ${scale(60)}px;
  padding: 30px 20px;
  flex-direction: column;
  flex: 1;
  margin-bottom: ${scale(20)}px;
`

export const SettingsContainerItemIcon = styled.Image`
  width: 24px;
  height: 24px;
`
export const Header = styled.View`
  margin-top: ${scale(50)}px;
  margin-bottom: ${scale(20)}px;
`
export const Content = styled.View`
  padding: 0px 20px;
`
export const HeaderButton = styled.TouchableOpacity`
  position: absolute;
  top: 5px;
  left: 20px;
`
export const IconButton = styled.Image`
  width: 20px;
  height: 20px;
  resize-mode: contain;
`

export const VersionText = styled(Text)`
  font-size: 14px;
  margin-top: 20px;
  font-weight: 100;
  color: ${({ theme }) => theme.colors.paragraph};
`

export const SubscribeContainer = styled.TouchableOpacity`
  width: ${scale(110)}px;
  height: ${scale(45)}px;
  justify-content: center;
  align-items: center;
  background-color: ${palette.white};
  border-radius: ${scale(30)}px;
`
export const EmptySubscribeContainer = styled.TouchableOpacity`
  width: ${scale(250)}px;
  height: ${scale(50)}px;
  justify-content: center;
  align-items: center;
  background-color: ${({ theme }) => theme.colors.white};
  border-radius: ${scale(30)}px;
  margin-left: ${scale(50)}px;
`

export const AVATAR_WIDTH = 60
const AVATAR_BORDER_WIDTH = AVATAR_WIDTH + 10

export const styles = StyleSheet.create({
  imageStyle: {
    width: AVATAR_WIDTH,
    height: AVATAR_WIDTH,
    borderRadius: AVATAR_WIDTH / 2,
  },
  imageLoaderStyle: {
    marginLeft: 80,
    color: theme.colors.white,
  },
  iconStyle: {
    width: 30,
    height: 30,
  },
  rowCenter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    flex: 1,
    marginLeft: 25,
  },
  locationLabel: {
    fontFamily: typography.nats,
  },
  locationText: {
    color: theme.colors.silverChalice,
    fontWeight: 'bold',
    fontFamily: typography.nats,
  },
  arrowRightIcon: {
    width: 16,
    height: 16,
    tintColor: theme.colors.silverChalice,
  },
  firstName: {
    fontFamily: typography.nats,
    width: '100%',
    lineHeight: 32,
    marginBottom: 16,
  },
  modeTextStyle: {
    color: theme.colors.silverChalice,
    fontWeight: 'bold',
    fontFamily: `${typography.nats}`,
  },
  userContainer: {
    backgroundColor: Color.PURPLE,
    width: AVATAR_BORDER_WIDTH,
    height: AVATAR_BORDER_WIDTH,
    borderRadius: AVATAR_BORDER_WIDTH / 2,
    justifyContent: 'center',
    alignContent: 'center',
  },
  modalHeader: {
    marginTop: Platform.OS === 'ios' ? 60 : 30,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  doneAction: { justifyContent: 'flex-end', flexDirection: 'row', flex: 0.33 },
  modalFirstName: { justifyContent: 'center', flex: 0.33 },
  headerBgImgStyle: {
    alignItems: 'center',
    paddingVertical: SCREEN_HEIGHT * 0.035,
    marginVertical: SCREEN_HEIGHT * 0.012,
    justifyContent: 'space-between',
    height: SCREEN_HEIGHT * 0.27,
    width: '100%',
    borderRadius: 15,
    overflow: 'hidden',
  },
  fontWeightForAndroidHeader:
    Platform.OS == 'android'
      ? { fontFamily: typography['poppins-semibold'], fontWeight: '600' }
      : { fontFamily: typography['poppins-semibold'] },
  fontWeightForAndroidSub:
    Platform.OS == 'android'
      ? { fontFamily: typography['poppins-medium'], fontWeight: '600' }
      : { fontFamily: typography['poppins-medium'] },
  modal: {
    backgroundColor: palette.white,
    margin: 0,
    minHeight: SCREEN_HEIGHT * 1.1,
  },
  bgOverlay: {
    position: 'absolute',
    height: '150%',
    width: '100%',
    top: 0,
    bottom: 0,
    backgroundColor: palette.black,
    opacity: 0.4,
  },
})
