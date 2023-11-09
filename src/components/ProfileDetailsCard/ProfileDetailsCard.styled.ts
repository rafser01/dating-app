import styled from 'styled-components/native'
import { SCREEN_WIDTH } from '../../constants/layout'
import FastImage from 'react-native-fast-image'
import { StyleSheet } from 'react-native'
import { palette, typography } from '../../theme'
import { spacing } from '../../theme/spacing'
import { IS_IOS } from '../../constants/breakpoint'

const PADDING_CONTAINER = SCREEN_WIDTH * 0.0625
const CONTAINER_WIDTH = SCREEN_WIDTH * 0.9
const ITEM_WIDTH = SCREEN_WIDTH * 0.8
const INFO_FONT_SIZE = SCREEN_WIDTH * 0.0675 * 0.55

export const ProfileDetailsCardContainer = styled.View`
  border-radius: 8px;
  background-color: ${({ theme }) => theme.colors.background};
  width: ${CONTAINER_WIDTH}px;
  margin-top: 8px;
  margin-bottom: 8px;
  padding-horizontal: ${PADDING_CONTAINER * 0.7}px;
  padding-vertical: ${PADDING_CONTAINER * 0.75}px;
`

export const ProfileDetailsContentContainer = styled.View`
  flex-direction: row;
`
export const ProfileDetailsWorkContent = styled.View`
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  padding-right: 10%;
  width: ${ITEM_WIDTH}px;
`
export const ProfileDetailsVerticalDivider = styled.View`
  height: 38px;
  width: 1.2px;
  background-color: ${({ theme }) => theme.colors.divider};
  margin-left: 15px;
  margin-right: 10px;
`
export const ProfileDetailsHorizontalDivider = styled.View`
  height: 1px;
  width: 108%;
  margin-vertical: 10px;
  background-color: ${({ theme }) => theme.colors.divider};
  margin-left: -10px;
`

export const ProfileDetailsIcon = styled(FastImage)`
  width: 20px;
  height: 20px;
`

export const styles = StyleSheet.create({
  ageContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    // flex: ,
  },
  detail: {
    fontSize: INFO_FONT_SIZE,
    marginLeft: 5,
  },
  locationContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    // flex: ,
    paddingRight: spacing['tiny'],
  },
  shadowStyle: {
    shadowColor: palette.background,
    shadowRadius: 1,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
  },
  elevationStyle: { elevation: 8 },
  profileDetailsIcon: {
    width: 25,
    height: 25,
    marginHorizontal: 5,
    marginBottom: 2,
  },
  profileLocationIcon: {
    marginRight: 5,
    width: 25,
    height: 25,
  },
  workIconStyle: { marginLeft: 2, width: 25, height: 25 },
  educationIconStyle: { marginLeft: -7, width: 28, height: 28, marginRight: 5 },
  ageText: {
    fontFamily: typography['poppins'],
    fontSize: INFO_FONT_SIZE,
    marginLeft: 10,
  },
  workJobText: {
    fontFamily: typography['poppins'],
    fontSize: INFO_FONT_SIZE,
    marginLeft: 5,
    // marginRight: 5,
  },
  schoolIconStyle: { width: 30, height: 30 },
  massIconStyle: { width: 25, height: 25, marginLeft: 2, marginRight: 10 },
  churchText: {
    fontFamily: typography['poppins'],
    fontSize: INFO_FONT_SIZE,
    marginLeft: 5,
  },
  dividerHorizontal: { marginVertical: 15 },
  profileDetailsContentContainer: { flex: 1, justifyContent: 'flex-start' },
  goto_mass: {
    fontFamily: typography.poppins,
    fontSize: INFO_FONT_SIZE,
    marginLeft: 5,
  },
  gen_info_text: {
    fontFamily: typography['poppins-medium'],
    fontSize: INFO_FONT_SIZE,
    marginLeft: 5,
    paddingTop: IS_IOS ? 0 : 3,
  },
})
