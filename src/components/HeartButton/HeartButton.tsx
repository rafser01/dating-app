import React, { useEffect, useState } from 'react'
import { View, StyleSheet, Animated } from 'react-native'
import {
  HeartContainer,
  HeartLeftSide,
  HeartRightSide,
  HeartTopSide,
} from './HeartButton.styled'
import RoundButton from '../RoundButton'
import { TouchableWithoutFeedback } from 'react-native-gesture-handler'
import { HeartButtonProps } from './HeartButton.props'
import { storage } from '../../utils/storage'
import { OUT_OF_LIKES_SCREEN } from '../../constants/storage'

const HeartButton = ({ onPressed, userId, ...props }: HeartButtonProps) => {
  const [liked, setLiked] = useState(false)
  const [likeLimit, setLikeLimit] = useState<string | null>('')
  const [scale] = useState(new Animated.Value(0))

  const onPressHeart = () => {
    if (likeLimit !== null) return
    setLiked(!liked)
    Animated.spring(scale, {
      toValue: 2,
      friction: 3,
      useNativeDriver: false,
    }).start(() => {
      scale.setValue(0)
    })
    onPressed && onPressed()
  }

  const getToken = async () => {
    const likesLimit = await storage.getString(OUT_OF_LIKES_SCREEN)
    setLikeLimit(likesLimit)
  }

  useEffect(() => {
    getToken()
    setTimeout(() => {
      setLiked(false)
    }, 500)
  }, [userId])

  const heartBounceButtonStyle = {
    transform: [
      {
        scale: scale.interpolate({
          inputRange: [0, 1, 2],
          outputRange: [1, 0.8, 1],
        }),
      },
    ],
  }

  const centerNonFilled = (
    <View
      style={[
        StyleSheet.absoluteFill,
        {
          transform: [{ scale: 0.94 }],
        },
      ]}>
      <HeartLeftSide emptyBackground />
      <HeartRightSide emptyBackground />
      <HeartTopSide emptyBackground />
    </View>
  )

  return (
    <TouchableWithoutFeedback onPress={onPressHeart}>
      <RoundButton shadowBackground>
        <HeartContainer
          {...props}
          as={Animated.View}
          style={heartBounceButtonStyle}>
          <HeartLeftSide />
          <HeartRightSide />
          {!liked && centerNonFilled}
        </HeartContainer>
      </RoundButton>
    </TouchableWithoutFeedback>
  )
}

export default HeartButton
