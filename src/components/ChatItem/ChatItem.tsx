import React, { useEffect } from 'react'
import { StyleSheet } from 'react-native'

import {
  CHAT_ITEM_HEIGHT,
  ChatItemContainer,
} from '../ChatItem/ChatItem.styled'
import Divider from '../Divider'
import { useSendbirdContext } from '../../contexts/senbird'
import { ChatItemProps } from './ChatItem.props'
import ChatItemAvatar from './components/ChatItemAvatar'
import { useSelector } from 'react-redux'
import { RootState } from '../../store'
import { RestyleText } from '../ReStyleText'
import { palette, typography } from '../../theme'
import { Box } from '../Box'
import Animated from 'react-native-reanimated'
import { translate } from '../../i18n'

const ChatItem = ({ authUser, conversation, onSelected }: ChatItemProps) => {
  // console.log(conversation.members, "=-=- conversation =-=-")
  const { user } = useSelector((state: RootState) => state.auth)
  const { setUser } = useSendbirdContext()
  const currentConversation = conversation
  const lastMessage = currentConversation?.last_message
  const otherUser = currentConversation?.members.find(
    (member) => member?.user_id !== authUser.id
  )
  const isDeleted = !otherUser
  // const nickName = currentConversation?.members
  useEffect(() => {
    if (user) {
      setUser(user)
    }
  }, [user?.id])

  return (
    <Animated.View style={{ height: CHAT_ITEM_HEIGHT }}>
      {!isDeleted && (
        <>
          <ChatItemContainer onPress={onSelected}>
            {otherUser && (
              <ChatItemAvatar
                hasStarIcon={conversation?.isSuperLike}
                conversationMember={otherUser}
              />
            )}
            <Box style={styles.content}>
              <RestyleText
                fontFamily={
                  currentConversation?.unread_message_count === 0
                    ? typography.poppins
                    : typography['poppins-medium']
                }
                style={styles.nickNameStyle}>
                {otherUser?.nickname}
              </RestyleText>
              {lastMessage && (
                <RestyleText
                  color={
                    currentConversation?.unread_message_count === 0
                      ? 'grey8'
                      : 'black'
                  }
                  fontFamily={
                    currentConversation?.unread_message_count === 0
                      ? typography.poppins
                      : typography['poppins-medium']
                  }
                  numberOfLines={1}
                  style={styles.lastMsgStyle}>
                  {lastMessage?.message?.includes('start the chat')
                    ? `Start the chat with ${
                        lastMessage?.message.split('invited')[0]
                      }`
                    : lastMessage?.message}
                </RestyleText>
              )}
            </Box>
            {lastMessage?.message?.includes('start the chat') && (
              <Box style={styles.startChatStyle}>
                <RestyleText style={styles.startChatFont}>
                  {translate('matches.startChat')}
                </RestyleText>
              </Box>
            )}
          </ChatItemContainer>
          <Divider size={0.5} mt={7.5} ml={12} mr={11} />
        </>
      )}
    </Animated.View>
  )
}

export default ChatItem

const styles = StyleSheet.create({
  nickNameStyle: {
    fontSize: 18,
    fontFamily: typography['poppins-medium'],
  },
  lastMsgStyle: {
    fontSize: 14,
    marginTop: 3,
  },
  startChatStyle: {
    backgroundColor: palette.green1,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 20,
    position: 'absolute',
    right: 10,
    top: 0,
  },
  startChatFont: {
    fontFamily: typography['poppins-semibold'],
    fontSize: 10,
    color: palette.white,
  },
  content: { width: '55%', marginLeft: 15, justifyContent: 'center' },
})
