import React from 'react'
import { View } from 'react-native'
import { Bubble, IMessage, BubbleProps } from 'react-native-gifted-chat'
import { SCREEN_WIDTH } from '../../constants/layout'
import { typography, palette } from '../../theme'
import {
  // MessageListBubbleLeftTriangle,
  // MessageListBubbleRightTriangle,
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
            // lineHeight: 30,
          },
          right: {
            fontFamily: typography.alata,
            color: 'white',
            // lineHeight: 30,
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
        renderTime={() => <View />}
      />
      {/* {props.position === 'left' ? (
        <MessageListBubbleLeftTriangle />
      ) : (
        <MessageListBubbleRightTriangle />
      )} */}
    </MessageListBubbleContainer>
  )
}

export default MessageBubble
