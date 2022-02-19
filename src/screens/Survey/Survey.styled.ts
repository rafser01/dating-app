import { View } from 'react-native'
import { Divider } from 'react-native-paper'
import styled from 'styled-components'
import { Text } from '../../components'
import Button from '../../components/Button'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'
import { SCREEN_WIDTH } from '../../constants/layout'

const DIVIDER_WIDTH = SCREEN_WIDTH * 0.6

export const SurveyContainer = styled(View)`
  justify-content: center;
  padding: ${() => (IS_BIG_SCREEN ? 10 : 0)}% 10%;
`

export const SurveyTitle = styled(Text)`
  margin-top: 30px;
  font-size: 28px;
`

export const SurveyDivider = styled(Divider)`
  margin: 35px 0;
  width: ${DIVIDER_WIDTH}px;
  height: 2.5px;
  background-color: ${({ theme }) => theme.colors.primary};
`
export const SurveyCenterContainer = styled(View)`
  align-items: center;
`
export const SurveySubtitle = styled(Text)`
  font-size: 22px;
  margin-bottom: 22px;
`
export const SurveyText = styled(Text)`
  font-size: 15px;
  margin-bottom: 22px;
  color: gray;
`
export const SurveyButtonContainer = styled(View)`
  margin-top: 20px;
  margin-bottom: 20px;
  justify-content: center;
  align-items: center;
`
export const SurveyButton = styled(Button)`
  width: 50%;
`
