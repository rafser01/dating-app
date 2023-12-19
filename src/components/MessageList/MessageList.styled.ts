import styled from 'styled-components/native'
import { Color } from '../../theme/color'
import { Platform, StyleSheet } from 'react-native'
import { palette, typography } from '../../theme'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants'

export const MessageListContainer = styled.View`
  flex: 1;
  padding-bottom: 15px;
`

export const DateView = styled.View`
  align-self: center;
  flex-direction: row;
`

export const DayText = styled.Text`
  font-weight: bold;
  color: ${Color.DISABLED_COLOR};
  font-size: 10px;
`

export const TimeText = styled.Text`
  font-weight: bold;
  color: ${Color.DISABLED_COLOR};
  font-size: 10px;
`

export const styles = StyleSheet.create({
  imageStyle: {
    width: 35,
    height: 35,
    borderRadius: 20,
  },
  loaderStyle: {
    marginLeft: 15,
    marginTop: 15,
  },
  sendTextStyle: {
    fontSize: 15,
    fontWeight: 'normal',
    fontFamily: typography.helvetica,
  },
  renderEarlierMessageLoader: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  customImageStyle: {
    width: SCREEN_WIDTH * 0.65,
    height: SCREEN_HEIGHT * 0.26,
  },
  // messageContainer: { marginTop: Platform.OS == 'ios' ? -40 : -20 },
  messageContainer: {
    // remove all negative 
    // marginBottom: 50
    paddingBottom: 5
  },
  inputToolBarStyle: {
    position: 'relative',
    // bottom: 0,
    marginTop: 20,
    borderTopWidth: 0,
    backgroundColor: Platform.OS == 'ios' ? palette.transparent : palette.white,
  },
  sendIcon: {
    width: 15,
    height: 25,
  },
  inputToolBarForProfile: {
    borderTopWidth: 0,
    backgroundColor: palette.white,
    padding: 10,
  },
})
