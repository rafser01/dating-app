import { StyleSheet, View } from 'react-native'
import styled from 'styled-components'

export const LikesProfileContainer = styled(View)`
  justify-content: center;
  align-items: center;
`

export const LikesProfileBackContainer = styled(View)`
  width: 100%;
  height: 50px;
  justify-content: center;
`

export const LikesProfileDiscoverContainer = styled(View)`
  margin-top: -10%;
`
export const DiscoverDislikeContainer = styled(View)`
  position: absolute;
  left: 5%;
`
export const styles = StyleSheet.create({
  profileContainer: { paddingTop: '5%' },
})
