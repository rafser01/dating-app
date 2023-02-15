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
import { ActivityIndicator } from '../AccountModal/AccountModal.styled'
import { palette } from '../../theme'
import { useSelector } from 'react-redux'
import { RootState } from '../../store'

const HeartButton = ({
  onPressed,
  userId,
  hide,
  ...props
}: HeartButtonProps) => {
  if (hide) {
    return null
  }
  const [liked, setLiked] = useState(false)
  const [scale] = useState(new Animated.Value(0))
  const { loading } = useSelector((state: RootState) => state.matches)
  const onPressHeart = () => {
    // NOTE: Heart Icon non filled
    // setLiked(!liked)
    Animated.spring(scale, {
      toValue: 2,
      friction: 3,
      useNativeDriver: false,
    }).start(() => {
      scale.setValue(0)
    })

    onPressed && onPressed()
  }

  useEffect(() => {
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
    <TouchableWithoutFeedback onPress={onPressHeart} disabled={props.disabled}>
      <RoundButton shadowBackground>
        <HeartContainer
          {...props}
          as={Animated.View}
          style={heartBounceButtonStyle}>
          {loading ? (
            <ActivityIndicator size={'small'} color={palette.primary} />
          ) : (
            <>
              <HeartLeftSide />
              <HeartRightSide />
              {!liked && centerNonFilled}
            </>
          )}
        </HeartContainer>
      </RoundButton>
    </TouchableWithoutFeedback>
  )
}

export default HeartButton
