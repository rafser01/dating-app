import React, { useState } from 'react'
import { Animated, StyleSheet } from 'react-native'
import FastImage from 'react-native-fast-image'
import { HeartContainer } from './HeartButton.styled'
import RoundButton from '../RoundButton'
import { TouchableWithoutFeedback } from 'react-native-gesture-handler'
import { HeartButtonProps } from './HeartButton.props'
import { ActivityIndicator } from '../AccountModal/AccountModal.styled'
import { palette } from '../../theme'
import { useSelector } from 'react-redux'
import { RootState } from '../../store'
import HeartIcon from '../../assets/icons/like_heart_2.png'

const HeartButton = ({ onPressed, hide, ...props }: HeartButtonProps) => {
  if (hide) {
    return null
  }

  const [scale] = useState(new Animated.Value(0))
  const { loading } = useSelector((state: RootState) => state.matches)
  const onPressHeart = () => {
    onPressed && onPressed()
  }

  const heartBounceButtonStyle = {
    transform: [
      {
        scale: scale.interpolate({
          inputRange: [0, 1, 2],
          outputRange: [1, 0.8, 1],
        }),
      },
    ],
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 2.5,
  }

  return (
    <TouchableWithoutFeedback onPress={onPressHeart} disabled={props.disabled}>
      <RoundButton shadowBackground>
        <HeartContainer
          {...props}
          as={Animated.View}
          style={heartBounceButtonStyle}>
          {loading ? (
            <ActivityIndicator size={'small'} color={palette.yellow6} />
          ) : (
            <>
              <FastImage source={HeartIcon} style={styles.image} />
            </>
          )}
        </HeartContainer>
      </RoundButton>
    </TouchableWithoutFeedback>
  )
}

export default HeartButton

const styles = StyleSheet.create({
  image: { width: 30, height: 30 },
})
