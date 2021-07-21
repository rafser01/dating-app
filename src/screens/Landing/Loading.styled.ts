import { View } from "react-native";
import { Title, Text } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import styled from "styled-components/native";
import { SCREEN_HEIGHT, SCREEN_WIDTH } from "../../constants/layout";
import { typography } from "../../theme/typography";

export const LandingContainer = styled.ImageBackground`
  flex: 1;
`
export const LandingSafeArea = styled(SafeAreaView)`
  flex: 1;
`
export const LandingTitle = styled(Title)`
  margin-top: ${SCREEN_HEIGHT * 0.12}px;
  font-family: ${typography.aclonica};
  line-height: 65px;
  font-size: 55px;
  text-align: center;
`

export const LandingSubTitle = styled(Text)`
  text-align: center;
  font-size: 15.5px;
  margin-top: 7.5px;
`

export const LandingActions = styled(View)`
  margin-top: auto;
  padding-horizontal: ${SCREEN_WIDTH * 0.125}px;
  margin-bottom: ${SCREEN_HEIGHT * 0.035}px;
`

export const LandingPolicy = styled(Text)<{ underline?: boolean }>`
  color: white;
  font-size: 12px;
  text-align: center;
  textDecorationLine: ${({ underline }) => underline? 'underline' : 'none'};
`