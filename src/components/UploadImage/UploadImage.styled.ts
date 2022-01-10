import { View } from 'react-native'
import styled from 'styled-components/native'
// import { SCREEN_WIDTH } from '../../constants/layout'
import Text from '../Text'

// const IMAGE_SIZE = SCREEN_WIDTH * 0.29

export const UploadImageContainer = styled(View)`
  margin-top: 10px;
  flex-direction: row;
  justify-content: space-between;
  flex-wrap: wrap;
`

export const UploadImageRequiredMessage = styled(Text)`
  font-size: 18px;
  line-height: 50px;
  color: ${({ theme }) => theme.colors.paragraph};
  font-size: 16px;
`
