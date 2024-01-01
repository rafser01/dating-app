import React from 'react'
import { Bubble, IMessage, BubbleProps } from 'react-native-gifted-chat'
import { SCREEN_WIDTH } from '../../constants/layout'
import { typography, palette } from '../../theme'
import { MessageListBubbleContainer } from './MessageBubble.styled'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'

/*
 * font size - iphone 11
 * font: 16
 */
const FONT_SIZE = SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.535 : 0.65)

type Props = {
  isSuperLike?: boolean
}

const MessageBubble = (props: BubbleProps<IMessage> & Props) => {
  const isItalicText = !!props.currentMessage?.text.includes(
    'Liked from retool' || 'Liked your photo' || 'Liked your answer'
  )
  const isLikedAnswer = props.currentMessage?._id == 1000
  return (
    <MessageListBubbleContainer>
      <Bubble
        {...props}
        textStyle={{
          left: {
            display: isLikedAnswer || props?.isSuperLike ? 'none' : undefined,
            fontFamily: isItalicText ? typography.poppins : typography.Goulong,
            color: palette.black2,
            paddingVertical: 4,
            fontSize: FONT_SIZE,
            lineHeight: FONT_SIZE * 1.4,
            fontStyle: isItalicText ? 'italic' : undefined,
          },
          right: {
            display: isLikedAnswer || props?.isSuperLike ? 'none' : undefined,
            fontFamily: typography.Goulong,
            color: palette.white,
            paddingVertical: 4,
            fontSize: FONT_SIZE,
            lineHeight: FONT_SIZE * 1.4,
          },
        }}
        wrapperStyle={{
          left: {
            backgroundColor: isLikedAnswer
              ? props?.isSuperLike
                ? palette.lightYellow
                : palette.white
              : palette.grey6,
            paddingHorizontal: !isLikedAnswer ? 3 : undefined,
            paddingVertical: !isLikedAnswer ? 3 : undefined,
            borderRadius: 12,
            maxWidth: SCREEN_WIDTH * 0.7,
            marginTop: -8,
          },
          right: {
            backgroundColor: palette.accent,
            marginRight: 6,
            paddingHorizontal: !isLikedAnswer ? 3 : 0,
            paddingVertical: !isLikedAnswer ? 3 : 0,
            borderRadius: 12,
            maxWidth: SCREEN_WIDTH * 0.7,
            marginTop: -8,
          },
        }}
        renderTime={() => <></>}
      />
    </MessageListBubbleContainer>
  )
}

export default MessageBubble
