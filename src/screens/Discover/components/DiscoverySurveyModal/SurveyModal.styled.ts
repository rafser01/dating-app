import styled from 'styled-components/native'
import { Platform, StyleSheet } from 'react-native'
import { Color } from '../../../../theme/color'
import { scale } from '../../../../utils/media'
import { Text } from '../../../../components'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../../constants/layout'
import { theme } from '../../../../theme'

export const SurveyHeader = styled.View`
  background-color: ${Color.PURPLE};
  padding: ${scale(10)}px;
  border-top-left-radius: ${scale(15)}px;
  border-top-right-radius: ${scale(15)}px;
  align-items: center;
`
export const SurveyHeaderMainText = styled(Text)`
  font-size: 20px;
  color: ${Color.WHITE};
  padding-top: 10px;
`

export const styles = StyleSheet.create({
  container: { justifyContent: 'center' },
  headerSubtext: {
    color: Color.WHITE,
    fontSize: 16,
    textAlign: 'center',
    padding: 15,
  },
  surveyElementInput: {
    paddingTop: Platform.OS == 'android' ? 0 : 20,
    paddingHorizontal: 10,
    borderColor: theme.colors.grey,
    borderWidth: 1,
    borderRadius: 10,
    minHeight: 60,
    maxHeight: SCREEN_HEIGHT * 0.25,
    width: SCREEN_WIDTH * 0.7,
    alignSelf: 'center',
  },
  elementContainer: {
    backgroundColor: Color.WHITE,
    paddingTop: 20,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
  },
  skipText: { marginTop: 20, color: Color.DISABLED_COLOR },
  thankyouText: {
    color: Color.WHITE,
    fontSize: 18,
    textAlign: 'center',
    padding: 15,
    fontWeight: '600',
  },
  surveryHeaderContainer: {
    height: '60%',
    backgroundColor: Color.PURPLE,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
  },
  logoStyle: { aspectRatio: 1 / 1, width: 80, height: 80 },
})
