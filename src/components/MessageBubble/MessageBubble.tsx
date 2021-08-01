import React from 'react'
import { View } from 'react-native'
import { Bubble, IMessage, BubbleProps } from 'react-native-gifted-chat'
import { typography, palette } from '../../theme'
import {
  MessageListBubbleLeftTriangle,
  MessageListBubbleRightTriangle,
  MessageListBubbleContainer,
} from './MessageBubble.styled'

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
            backgroundColor: '#eeeeee',
            paddingHorizontal: 3,
            paddingVertical: 8,
            borderRadius: 12,
          },
          right: {
            backgroundColor: palette.accent,
            marginRight: 6,
            paddingHorizontal: 3,
            paddingVertical: 8,
            borderRadius: 12,
          },
        }}
        renderTime={() => <View />}
      />
      {props.position === 'left' ? (
        <MessageListBubbleLeftTriangle />
      ) : (
        <MessageListBubbleRightTriangle />
      )}
    </MessageListBubbleContainer>
  )
}

export default MessageBubble
