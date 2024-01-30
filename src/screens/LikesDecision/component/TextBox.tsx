import React, { useEffect, useState } from 'react'
import { Keyboard, View, ViewStyle, TouchableOpacity } from 'react-native'
import KeyboardManager from 'react-native-keyboard-manager'

import * as Animatable from 'react-native-animatable'
import { palette } from '../../../theme'
import { styles } from '../LikesDecision.styles'

import { translate } from '../../../i18n'
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants'
import { dynamicCSS } from '../../../utils/styleUtils'
import { findMax } from '../../../utils/helper'
import { ReStyleTextInput } from '../../../components/ReStyleText'

type Props = {
  type: 'comment' | 'message'
  setBottomMargin?: (v: number) => void
  inputText: string
  setInputText: (v: string) => void
  style?: ViewStyle
}
let isUnmounted = false
export const TextBox: React.FC<Props> = ({
  type,
  setBottomMargin,
  inputText,
  setInputText,
}) => {
  const remainingCharacterLimit = 180 - inputText.length
  useEffect(() => {
    const willShow = Keyboard.addListener('keyboardWillShow', (evt) => {
      setBottomMargin && setBottomMargin(evt.endCoordinates.height)
    })
    const willHide = Keyboard.addListener('keyboardWillHide', () => {
      setBottomMargin && setBottomMargin(0)
    })
    return () => {
      willShow.remove()
      willHide.remove()
    }
  }, [])

  useEffect(() => {
    KeyboardManager && KeyboardManager.setEnableAutoToolbar(false)
    return () => {
      KeyboardManager && KeyboardManager.setEnableAutoToolbar(true)
    }
  }, [])

  useEffect(() => {
    isUnmounted = false
    upperKeyboard.value = withTiming(height, { duration: 700 })
    return () => {
      isUnmounted = true
    }
  }, [])

  const animatedBorderRadius = useSharedValue<number>(1)
  const commentInputWidth = useSharedValue<number>(0)
  const doneOpacity = useSharedValue<number>(0)
  const doneScale = useSharedValue<number>(0)
  const upperKeyboard = useSharedValue<number>(0)

  const borderRadiusAnimatedStyle = useAnimatedStyle(() => ({
    borderRadius: interpolate(animatedBorderRadius.value, [1, 0], [10, 0]),
  }))
  const inputWidthAnimatedStyled = useAnimatedStyle(() => ({
    width: interpolate(
      commentInputWidth.value,
      [0, 1],
      [SCREEN_WIDTH * 0.82, SCREEN_WIDTH]
    ),
    // minWidth: SCREEN_WIDTH * .
  }))
  const doneAnimatedStyled = useAnimatedStyle(() => ({
    opacity: interpolate(doneOpacity.value, [0, 1], [0, 1]),
    transform: [
      {
        scale: interpolate(doneScale.value, [0, 1], [0, 1]),
      },
    ],
  }))

  const keyboardAnimation = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: interpolate(
          upperKeyboard.value,
          [0, 27, 55, 82, 109, 137, 164],
          [
            0,
            SCREEN_HEIGHT * 0.0006,
            -SCREEN_HEIGHT * 0.012,
            -SCREEN_HEIGHT * 0.043,
            -SCREEN_HEIGHT * 0.074,
            -SCREEN_HEIGHT * 0.105,
            -SCREEN_HEIGHT * 0.135,
          ]
        ),
      },
    ],
  }))

  const [height, setHeight] = useState<number>(0)

  return (
    <Animated.View
      style={[
        borderRadiusAnimatedStyle,
        inputWidthAnimatedStyled,
        styles.comment,
        keyboardAnimation,
        { minWidth: SCREEN_WIDTH * 0.8 },
      ]}>
      <ReStyleTextInput
        returnKeyType="next"
        maxLength={180}
        multiline={true}
        numberOfLines={5}
        placeholder={
          type == 'comment'
            ? translate('likesDecision.add_a_comment')
            : translate('likesDecision.writeAMessage')
        }
        placeholderTextColor={palette.grey8}
        value={inputText}
        onChangeText={setInputText}
        onPressIn={() => {
          animatedBorderRadius.value = withTiming(0, { duration: 500 })
          commentInputWidth.value = withTiming(1, { duration: 500 })
          doneOpacity.value = withTiming(1, { duration: 300 })
          doneScale.value = withTiming(1, { duration: 400 })
          upperKeyboard.value = withTiming(1, { duration: 700 })
        }}
        onBlur={() => {
          animatedBorderRadius.value = withTiming(1, { duration: 500 })
          commentInputWidth.value = withTiming(0, { duration: 500 })
          doneOpacity.value = withTiming(0, { duration: 1000 })
          doneScale.value = withTiming(0, { duration: 400 })
          upperKeyboard.value = withTiming(0, { duration: 700 })
        }}
        onContentSizeChange={(event) => {
          if (isUnmounted == true) return
          setHeight(Math.floor(event.nativeEvent.contentSize.height))
        }}
        style={[
          type == 'comment' ? styles.commentInput : styles.messageInput,
          dynamicCSS('height', findMax(SCREEN_HEIGHT * 0.055, height)),
        ]}
      />

      {type == 'comment' && remainingCharacterLimit < 50 ? (
        <View style={styles.doneGroup}>
          <View style={styles.height}>
            {/* {remainingCharacterLimit < 50 ? ( */}
            <Animatable.Text
              easing={'ease-in-out'}
              useNativeDriver={true}
              animation="fadeIn"
              style={{
                color:
                  remainingCharacterLimit < 10 ? palette.error : palette.grey3,
              }}>
              {remainingCharacterLimit}
            </Animatable.Text>
            {/* ): null} */}
          </View>
        </View>
      ) : null}
      <TouchableOpacity
        onPress={() => {
          Keyboard.dismiss()
        }}
        style={styles.doneContainer}>
        <Animated.Text style={[styles.doneTextStyle, doneAnimatedStyled]}>
          {translate('common.done')}
        </Animated.Text>
      </TouchableOpacity>
    </Animated.View>
  )
}
