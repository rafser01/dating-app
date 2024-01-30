import React from 'react'
import { Bubble, IMessage, BubbleProps } from 'react-native-gifted-chat'
import { SCREEN_WIDTH } from '../../constants/layout'
import { typography, palette } from '../../theme'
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
  const isItalicText = !!props.currentMessage?.text
    ?.toLowerCase()
    .includes(
      'Liked from retool'.toLowerCase() ||
        'Liked your photo'.toLowerCase() ||
        'Liked your answer'.toLowerCase()
    )
  const isStartTheChatWith =
    (props.currentMessage?.text
      ?.toLowerCase()
      .includes('Start the chat with'.toLowerCase()) &&
      props.currentMessage?.genarated) ||
    props.previousMessage?.text
      ?.toLowerCase()
      .includes(
        'Liked from retool'.toLowerCase() ||
          'Liked your photo'.toLowerCase() ||
          'Liked your answer'.toLowerCase()
      )

  const isLikedAnswer = props.currentMessage?._id == 1000

  return (
    <Bubble
      {...props}
      containerStyle={{
        left: { marginTop: 10 },
        right: { marginTop: 10 },
      }}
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
          color: isStartTheChatWith ? palette.black2 : palette.white,
          paddingVertical: 4,
          fontSize: FONT_SIZE,
          lineHeight: FONT_SIZE * 1.4,
        },
      }}
      wrapperStyle={{
        left: {
          alignSelf: isStartTheChatWith ? 'center' : undefined,
          backgroundColor: isLikedAnswer
            ? props?.isSuperLike
              ? palette.lightYellow
              : palette.white
            : palette.grey6,
          paddingHorizontal: !isLikedAnswer ? 3 : undefined,
          paddingVertical: !isLikedAnswer ? 3 : undefined,
          borderRadius: 12,
          borderBottomLeftRadius: isStartTheChatWith ? 12 : 3,
          maxWidth: SCREEN_WIDTH * 0.7,
          marginTop: -8,
          marginLeft: 8,
        },
        right: {
          alignSelf: isStartTheChatWith ? 'center' : undefined,
          backgroundColor: isStartTheChatWith ? palette.grey12 : palette.accent,
          marginRight: isStartTheChatWith ? 60 : 6,
          paddingHorizontal: !isLikedAnswer ? 3 : 0,
          paddingVertical: !isLikedAnswer ? 3 : 0,
          borderRadius: 12,
          borderBottomRightRadius: isStartTheChatWith ? 12 : 3,
          maxWidth: SCREEN_WIDTH * 0.7,
          marginTop: -8,
        },
      }}
      renderTime={() => <></>}
    />
  )
}

export default MessageBubble
