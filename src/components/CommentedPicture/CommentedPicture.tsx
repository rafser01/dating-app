import React, { forwardRef, useImperativeHandle, useRef } from 'react'
import { View } from 'react-native'
import { RecommendedUser } from '../../fetchers/users.types'
import { Photo } from '../ProfilePhoto/Photo'
import { styles } from './CommentedPicture.styles'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { TouchableOpacity } from 'react-native-gesture-handler'

type Props = {
  me: RecommendedUser
  comment: string
  liked_image_id: string
  paddingHorizontal: number
  isSuperLike: boolean
}
export const CommentedPicture: React.FC<Props> = forwardRef(({
  me,
  liked_image_id,
  comment,
  paddingHorizontal,
  isSuperLike,
}, ref) => {
  const isOpenContent = useRef(0)
  const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity)
  const containerTranslateYValue = useSharedValue(0)
  const animatedStyle = useAnimatedStyle(() => ({
    paddingHorizontal: paddingHorizontal,
    zIndex: 10000,
    transform: [{
      translateY: containerTranslateYValue.value
    }]
  }))
  useImperativeHandle(ref, () => ({
    test: () => alert('-')
  }))
  return (
    <AnimatedTouchable onPress={() => {
      // if(isOpenContent.current < 1){
      //   isOpenContent.current = 1
        containerTranslateYValue.value = withTiming(100, {duration: 1000})
      // }
    }} activeOpacity={.9} style={animatedStyle}>
      <Photo
        imageStyle={styles.height100}
        friend={me as RecommendedUser}
        id={liked_image_id as string}
        comment={comment as string}
        isSuperLike={isSuperLike}
      />
    </AnimatedTouchable>
  )
})
