import React, { MutableRefObject, useRef } from 'react'
import { ReStyleTextInput } from '../../ReStyleText'
import { Platform, TextInput } from 'react-native'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { palette } from '../../../theme'
import { SCREEN_WIDTH } from '../../../constants'
import { dynamicCSS } from '../../../utils/styleUtils'

type Props = {
  composerInputRef: MutableRefObject<TextInput>
  composerProps: unknown
  onTextChanged: (v: string) => void
  setBottomOffset?: (v: number) => void
}

export const InputComposer: React.FC<Props> = ({
  composerInputRef,
  composerProps,
  onTextChanged,
}) => {
  const borderRadius = useSharedValue(30)
  const composerMinHeight = useSharedValue(50)
  const perLineHeight = useRef(Platform.OS == 'ios' ? 1 : 17)
  const default_height = Platform.OS == 'ios' ? 33 : 17
  const containerStyle = useAnimatedStyle(() => ({
    borderRadius: borderRadius.value,
    borderWidth: 1,
    borderColor: palette.grey4,
    marginHorizontal: 14,
    backgroundColor: palette.white,
    flex: 1,
    height: composerMinHeight.value,
    justifyContent: 'center',
    paddingHorizontal: 20,
    maxHeight:
      default_height + perLineHeight.current * 4 <= 50
        ? 50
        : default_height + perLineHeight.current * 4,
    maxWidth: SCREEN_WIDTH - SCREEN_WIDTH * 0.07 - SCREEN_WIDTH * 0.15,
  }))
  return (
    <Animated.View style={containerStyle}>
      <ReStyleTextInput
        ref={composerInputRef}
        {...composerProps}
        multiline={true}
        onContentSizeChange={(event) => {
          composerMinHeight.value = withTiming(
            default_height + event.nativeEvent.contentSize.height,
            { duration: 500 }
          )
          if (default_height + event.nativeEvent.contentSize.height > 55) {
            borderRadius.value = withTiming(15, { duration: 500 })
          } else {
            borderRadius.value = withTiming(30, { duration: 1000 })
          }

          if (perLineHeight.current == 1) {
            perLineHeight.current = event.nativeEvent.contentSize.height
          }
        }}
        style={dynamicCSS('fontSize', 17)}
        onChangeText={(text) => {
          onTextChanged && onTextChanged(text)
        }}
      />
    </Animated.View>
  )
}
