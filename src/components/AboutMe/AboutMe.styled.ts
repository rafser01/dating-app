import styled from 'styled-components/native'

export const AboutMeContainer = styled.View<{ valid: boolean }>`
  position: relative;
  margin: 7px 0px 7px 0px;
  padding: 10px;
  background-color: white;
  border-style: ${({ valid }) => (valid ? 'solid' : 'solid')};
  border-radius: 10px;
  border-width: ${({ valid }) => (valid ? '0.75px' : '2px')};
  border-color: ${({ theme }) => theme.colors.divider};
  min-height: 90px;
`
