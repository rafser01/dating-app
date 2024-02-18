import React, { MutableRefObject, useRef } from 'react'
import { ScrollView, TouchableOpacity } from 'react-native'
import { useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../../store'
import { useDispatch } from 'react-redux'

import { dynamicCSS } from '../../utils/styleUtils'
import { Box } from '../Box'
import { profileAnswerStyle } from './ProfileAnswers.style'
import { TUserQuote } from '../../fetchers/user_quotes.types'
import { IconButton } from 'react-native-paper'
import { palette } from '../../theme'
import { RestyleText } from '../ReStyleText'
import { updateCategoryButton } from '../../store/signup/Signup.slice'

type Props = {
  category: string
  answers?: TUserQuote[]

  scrollViewRef: MutableRefObject<ScrollView>
  getCurrentScrollPositionX: () => number
}
export const CategoryButton: React.FC<Props> = ({ category, answers }) => {
  const touchViewRef = useRef()
  const { selectedCategoryButton } = useSelector(
    (state: RootState) => state.signupStore
  )
  const dispatch = useDispatch<AppDispatch>()
  const handleCategoryPress = (category: string) => {
    dispatch(updateCategoryButton(category))
    // if(touchViewRef?.current){
    //     touchViewRef?.current?.measure(
    //         (fx, fy, width, height, px, py) => {
    //             // here px required only

    //           if(scrollViewRef?.current){
    //             const remainingSpace =  SCREEN_WIDTH - (fx+width)
    //             if(Math.abs(remainingSpace) < width){
    //                 console.log(remainingSpace)
    //                 // scrollViewRef?.current?.scrollTo({
    //                 //         animated: true, x: , y: 0
    //                 //     })
    //             }

    //           }
    //         }
    //       )
    // }
  }

  return (
    <TouchableOpacity
      ref={touchViewRef}
      onPress={() => handleCategoryPress(category)}
      style={dynamicCSS('marginHorizontal', 5)}>
      <Box
        style={profileAnswerStyle.markedQuestionStyle}
        backgroundColor={
          selectedCategoryButton === category ? 'primary' : 'white'
        }>
        {answers?.map((item) => item.prompt.category).indexOf(category) > -1 ? (
          <IconButton
            icon={require('../../assets/icons/Tick.png')}
            size={18}
            centered={true}
            color={
              selectedCategoryButton === category
                ? palette.white
                : palette.primary
            }
            style={profileAnswerStyle.tickIcon}
          />
        ) : null}
        <RestyleText
          color={selectedCategoryButton === category ? 'white' : 'primary'}
          fontSize={15}
          fontFamily="poppins-medium">
          {category || ''}
        </RestyleText>
      </Box>
    </TouchableOpacity>
  )
}
