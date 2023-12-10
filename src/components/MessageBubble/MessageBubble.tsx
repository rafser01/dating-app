import React from 'react'
import { Bubble, IMessage, BubbleProps } from 'react-native-gifted-chat'
import { SCREEN_WIDTH } from '../../constants/layout'
import { typography, palette } from '../../theme'
import { MessageListBubbleContainer } from './MessageBubble.styled'

type Props = {
  isSuperLike?: boolean
}

const MessageBubble = (props: BubbleProps<IMessage> & Props) => {
  const isLikedAnswer = props.currentMessage?._id == 1000
  return (
    <MessageListBubbleContainer>
      <Bubble
        {...props}
        textStyle={{
          left: {
            fontFamily: typography['poppins-medium'],
            color: 'black',
            paddingVertical: 4,
            fontSize: 16,
          },
          right: {
            fontFamily: typography['poppins-medium'],
            color: 'white',
            paddingVertical: 4,
            fontSize: 16,
          },
        }}
        wrapperStyle={{
          left: {
            backgroundColor: isLikedAnswer
              ? props?.isSuperLike
                ? palette.lightYellow
                : palette.orangeLight
              : palette.white4,
            paddingHorizontal: 3,
            paddingVertical: 3,
            borderRadius: 12,
            maxWidth: SCREEN_WIDTH * 0.7,
          },
          right: {
            backgroundColor: palette.accent,
            marginRight: 6,
            paddingHorizontal: 3,
            paddingVertical: 3,
            borderRadius: 12,
            maxWidth: SCREEN_WIDTH * 0.7,
            marginTop: -7,
          },
        }}
        renderTime={() => <></>}
      />
    </MessageListBubbleContainer>
  )
}

export default MessageBubble
