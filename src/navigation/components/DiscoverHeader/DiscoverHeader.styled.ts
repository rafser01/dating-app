import styled from 'styled-components/native'
import { SCREEN_WIDTH } from '../../../constants/layout'

import { StyleSheet } from 'react-native'
import { typography } from '../../../theme'

export const DiscoverHeaderContainer = styled.View<{ scrolled: boolean }>`
  background-color: ${({ theme }) => theme.colors.background};
  padding-top: 11%;
  ${({ scrolled }) =>
    scrolled &&
    `
  flex-direction: row;
  padding-horizontal: ${SCREEN_WIDTH * 0.035}px;
  `}
`

export const DiscoverHeaderIconContainer = styled.View<{ top: number }>`
  align-self: flex-end;
  position: absolute;
  right: 10px;
  top: ${({ top }) => top * 1}px;
`

export const DiscoverHeaderTitleContainer = styled.View`
  width: 100%;
  justify-content: center;
  align-items: center;
`

export const styles = StyleSheet.create({
  title: {
    fontSize: 30,
    fontFamily: typography.timesBold,
    marginLeft: 20,
  },
  titleScrolled: {
    fontSize: 20,
    fontFamily: typography['poppins-semibold'],
  },
})
