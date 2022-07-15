import React from 'react'
import { Bubble, IMessage, BubbleProps } from 'react-native-gifted-chat'
import { SCREEN_WIDTH } from '../../constants/layout'
import { typography, palette } from '../../theme'
import { MessageListBubbleContainer } from './MessageBubble.styled'

const MessageBubble = (props: BubbleProps<IMessage>) => {
  return (
    <MessageListBubbleContainer>
      <Bubble
        {...props}
        textStyle={{
          left: {
            fontFamily: typography.alata,
            color: 'black',
          },
          right: {
            fontFamily: typography.alata,
            color: 'white',
          },
        }}
        wrapperStyle={{
          left: {
            backgroundColor: '#f6f6f6',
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
