import styled from 'styled-components/native'
import { typography } from '../../../theme'
import { StyleSheet } from 'react-native'

export const TabHeaderContainer = styled.View`
  background-color: ${({ theme }) => theme.colors.background};
  padding-top: 11%;
`

export const TabHeaderIconContainer = styled.View<{ top: number }>`
  align-self: flex-end;
  position: absolute;
  right: 10px;
  top: ${({ top }) => top * 1}px;
`

export const styles = StyleSheet.create({
  title: {
    fontSize: 30,
    fontFamily: typography.timesBold,
    marginLeft: 20,
  },
})
