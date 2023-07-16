import React, { MutableRefObject, useRef } from 'react'
import { ReStyleTextInput } from '../../ReStyleText'
import { TextInput } from 'react-native'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { palette } from '../../../theme'

type Props = {
  composerInputRef: MutableRefObject<TextInput>
  composerProps: unknown
  onTextChanged: (v: string) => void
  setBottomOffset: (v: number) => void
}

export const InputComposer: React.FC<Props> = ({
  composerInputRef,
  composerProps,
  onTextChanged,
}) => {
  const borderRadius = useSharedValue(30)
  const composerMinHeight = useSharedValue(50)
  const perLineHeight = useRef(1)
  const containerStyle = useAnimatedStyle(() => ({
    borderRadius: borderRadius.value,
    borderWidth: 1,
    borderColor: palette.grey4,
    marginLeft: 24,
    backgroundColor: 'transparent',
    flex: 1,
    height: composerMinHeight.value,
    justifyContent: 'center',
    paddingHorizontal: 16,
    maxHeight:
      33 + perLineHeight.current * 4 <= 50
        ? 50
        : 33 + perLineHeight.current * 4,
  }))
  return (
    <Animated.View style={containerStyle}>
      <ReStyleTextInput
        ref={composerInputRef}
        {...composerProps}
        multiline={true}
        onContentSizeChange={(event) => {
          composerMinHeight.value = withTiming(
            33 + event.nativeEvent.contentSize.height,
            { duration: 500 }
          )
          if (33 + event.nativeEvent.contentSize.height > 50) {
            borderRadius.value = withTiming(15, { duration: 500 })
          } else {
            borderRadius.value = withTiming(30, { duration: 1000 })
          }

          if (perLineHeight.current == 1) {
            perLineHeight.current = event.nativeEvent.contentSize.height
          }
        }}
        onChangeText={(text) => {
          onTextChanged && onTextChanged(text)
        }}
      />
    </Animated.View>
  )
}
