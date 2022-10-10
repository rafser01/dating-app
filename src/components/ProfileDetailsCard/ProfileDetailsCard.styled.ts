import styled from 'styled-components/native'
import { SCREEN_WIDTH } from '../../constants/layout'
import FastImage from 'react-native-fast-image'
import { StyleSheet } from 'react-native'
import { theme } from '../../theme'
import { spacing } from '../../theme/spacing'

const PADDING_CONTAINER = SCREEN_WIDTH * 0.0625
const CONTAINER_WIDTH = SCREEN_WIDTH * 0.9
const ITEM_WIDTH = SCREEN_WIDTH * 0.8
const INFO_FONT_SIZE = SCREEN_WIDTH * 0.0675 * 0.6

export const ProfileDetailsCardContainer = styled.View`
  border-radius: 8px;
  background-color: ${({ theme }) => theme.colors.background};
  width: ${CONTAINER_WIDTH}px;
  margin-top: 8px;
  margin-bottom: 8px;
  padding-horizontal: ${PADDING_CONTAINER}px;
  padding-vertical: ${PADDING_CONTAINER * 0.7}px;
`

export const ProfileDetailsContentContainer = styled.View`
  flex-direction: row;
  width: ${ITEM_WIDTH}px;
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
  margin-right: 5px;
`
export const ProfileDetailsHorizontalDivider = styled.View`
  height: 1.2px;
  width: 100%;
  margin-vertical: 10px;
  background-color: ${({ theme }) => theme.colors.divider};
`

export const ProfileDetailsIcon = styled(FastImage)`
  width: 20px;
  height: 20px;
`

export const styles = StyleSheet.create({
  ageContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  detail: {
    fontSize: INFO_FONT_SIZE,
  },
  locationContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    flex: 7,
    paddingRight: spacing['tiny'],
  },
  shadowStyle: {
    shadowColor: theme.colors.black,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.16,
  },
  elevationStyle: { elevation: 8 },
  profileDetailsIcon: { width: 20, height: 20, marginHorizontal: 5 },
  profileLocationIcon: {
    marginRight: 5,
    width: 18,
    height: 18,
  },
  workIconStyle: { marginRight: 10, width: 18, height: 18 },
  educationIconStyle: { marginLeft: -7, width: 28, height: 28, marginRight: 5 },
})
