import { View } from 'react-native'
import styled from 'styled-components'

export const LikesContainer = styled(View)`
  margin: 0 5%;
`

export const LikesEmptyContainer = styled(View)`
  height: 94%;
  border: 1px dashed ${({ theme }) => theme.colors.divider};
  border-radius: 10px;
  justify-content: center;
  align-items: center;
`

export const LikesCardsContainer = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  flex-wrap: wrap;
`
