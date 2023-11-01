import styled from 'styled-components/native'
import Text from '../../components/Text'
import { Color } from '../../theme/color'
import { scale } from '../../utils/media'

import { StyleSheet } from 'react-native'
import { palette, theme, typography } from '../../theme'
import { SCREEN_HEIGHT } from '../../constants'

export const SettingsContainer = styled.View`
  margin-top: ${scale(60)};
  padding: 30px 20px;
  flex-direction: column;
  flex: 1;
  margin-bottom: ${scale(20)}px;
`
export const SettingsContainerItem = styled.TouchableOpacity`
  flex-direction: row;
  justify-content: space-between;
  border-bottom-width: 0.5px;
  border-color: ${({ theme }) => theme.colors.divider};
  padding: 10px 0px;
  align-items: center;
`
export const SettingsContainerUserItem = styled.TouchableOpacity`
  flex-direction: column;
  justify-content: space-between;
  border-bottom-width: 0.5px;
  margin-bottom: 20px;
  border-color: ${({ theme }) => theme.colors.divider};
  padding: 10px 0px;
  align-items: center;
`
export const SettingsUserNameContainer = styled.TouchableOpacity`
  width: 100px;
  height: 100px;
  border-radius: 50px;
  background-color: white;
  position: relative;
  flex-direction: column;
  justify-content: space-evenly;
  align-items: center;
  margin-top: -40px;
  margin-bottom: -40px;
`
export const SettingsContainerItemIcon = styled.Image`
  width: 20px;
  height: 20px;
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
export const SettingTitleText = styled(Text)`
  font-size: 16px;
  margin-top: 20px;

  font-weight: bold;
  color: ${({ theme }) => theme.colors.paragraph};
`

export const VersionText = styled(Text)`
  font-size: 14px;
  margin-top: 20px;
  font-weight: 100;
  color: ${({ theme }) => theme.colors.paragraph};
`

export const SubscribeContainer = styled.TouchableOpacity`
  width: ${scale(120)}px;
  height: ${scale(50)}px;
  justify-content: center;
  align-items: center;
  background-color: ${({ theme }) => palette.white};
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
    marginTop: 60,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  doneAction: { justifyContent: 'flex-end', flexDirection: 'row', flex: 0.33 },
  modalFirstName: { justifyContent: 'center', flex: 0.33 },
  headerBgImgStyle: {
    alignItems: 'center',
    paddingVertical: scale(30),
    marginVertical: scale(10),
    justifyContent: 'space-between',
    height: SCREEN_HEIGHT * 0.25,
    width: '100%',
    borderRadius: 15,
    overflow: 'hidden',
  }
})
