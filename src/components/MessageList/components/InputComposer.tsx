import React, { MutableRefObject, useRef, useState } from 'react'
import { ReStyleTextInput } from '../../ReStyleText'
import { Platform, StyleSheet, TextInput } from 'react-native'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { palette, typography } from '../../../theme'
import { SCREEN_WIDTH } from '../../../constants'
import { IS_BIG_SCREEN, MAX_NUMBER_OF_LINES, MINIMUM_HEIGHT } from '../../../constants/breakpoint'
import { useLineCount } from '../../../hooks/use-inputLineCount/useLineCount'

/*
 * font size - iphone 11
 * font: 16
 */
const FONT_SIZE = SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.558 : 0.665)

type Props = {
  composerInputRef: MutableRefObject<TextInput>
  composerProps: unknown
  onTextChanged: (v: string) => void
  setBottomOffset?: (v: number) => void
  onLineNumberChange?: (v: number) => void
}

export const InputComposer: React.FC<Props> = ({
  composerInputRef,
  composerProps,
  onTextChanged,
  onLineNumberChange
}) => {
  const [text, setText] = useState('')
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  // const lineCount = useLineCount(text)
  const borderRadius = useSharedValue(30)
  const composerMinHeight = useSharedValue(MINIMUM_HEIGHT)
  const perLineHeight = useRef(Platform.OS == 'ios' ? 1 : 17)
  const default_height = Platform.OS == 'ios' ? 30 : 17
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
    maxHeight:composerMinHeight.value,
    //   default_height + perLineHeight.current * MAX_NUMBER_OF_LINES <= (MAX_NUMBER_OF_LINES * FONT_SIZE)
    //     ? 43
    //     : default_height + perLineHeight.current * MAX_NUMBER_OF_LINES,
    maxWidth: SCREEN_WIDTH - SCREEN_WIDTH * 0.07 - SCREEN_WIDTH * 0.15,
  }))
  return (
    <Animated.View style={[styles.initialStyle, containerStyle]}>
      <ReStyleTextInput
        ref={composerInputRef}
        {...composerProps}
        multiline={true}
        value={text}
        onContentSizeChange={(event) => {
          const contentHeight = event.nativeEvent.contentSize.height;
          const lines = Math.trunc(contentHeight / FONT_SIZE);
          onLineNumberChange && onLineNumberChange(lines)
          const height = lines <= MAX_NUMBER_OF_LINES ? lines * (FONT_SIZE * 1.5) : MAX_NUMBER_OF_LINES * (FONT_SIZE* 1.5) 
          composerMinHeight.value = withTiming(
            height < MINIMUM_HEIGHT ? MINIMUM_HEIGHT : height,
            { duration: 300 }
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
        style={styles.inputTextStyle}
        onChangeText={(text) => {
          setText(text)
          onTextChanged && onTextChanged(text)
        }}
      />
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  inputTextStyle: {
    fontFamily: typography.Goulong,
    fontSize: FONT_SIZE,
    paddingBottom: 4,
  },
  initialStyle: {
    flex: 1,
    justifyContent: 'center',
    borderRadius: 30,
    borderWidth: 1,
    borderColor: palette.grey4,
    marginHorizontal: 14,
    backgroundColor: palette.white,
    height: 44,
    paddingHorizontal: 20,
    maxHeight: 50,
  },
})
