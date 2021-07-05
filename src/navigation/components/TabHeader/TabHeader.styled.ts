import { Text } from "react-native-paper";
import styled from "styled-components/native";
import { SCREEN_WIDTH, SCREEN_HEIGHT } from "../../../constants/layout";


export const TabHeaderContainer = styled.View`
  background-color: ${({ theme }) => theme.colors.background};
  padding-horizontal: ${SCREEN_WIDTH * 0.035}px;
`

export const TabHeaderIconContainer = styled.View`
  align-self: flex-end;
`

export const TabHeaderTitle = styled(Text)`
  font-size: 30px;
  margin-left: 20px;
`