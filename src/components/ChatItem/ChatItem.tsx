import React, { useEffect } from 'react'
import { StyleSheet, View } from 'react-native'

import {
  ChatItemContainer,
  ChatItemTextContainer,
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
  const nickName = currentConversation?.members
  useEffect(() => {
    if (user) {
      setUser(user)
    }
  }, [user?.id])

  return (
    <View>
      {!isDeleted && (
        <>
          <ChatItemContainer onPress={onSelected}>
            {otherUser && (
              <ChatItemAvatar
                hasStarIcon={conversation?.isSuperLike}
                conversationMember={otherUser}
              />
            )}
            <ChatItemTextContainer>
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
                      ? 'paragraph'
                      : 'font'
                  }
                  fontFamily={
                    currentConversation?.unread_message_count === 0
                      ? typography.poppins
                      : typography['poppins-medium']
                  }
                  numberOfLines={1}
                  style={styles.lastMsgStyle}>
                  {lastMessage?.message}
                </RestyleText>
              )}
            </ChatItemTextContainer>
            {true && (
              <Box style={styles.startChatStyle}>
                <RestyleText style={styles.startChatFont}>
                  Start Chat
                </RestyleText>
              </Box>
            )}
          </ChatItemContainer>
          <Divider mt={7.5} ml={12} mr={11} />
        </>
      )}
    </View>
  )
}

export default ChatItem

const styles = StyleSheet.create({
  nickNameStyle: {
    fontSize: 20,
    // fontFamily: typography['poppins-medium']
  },
  lastMsgStyle: {
    fontSize: 16,
  },
  startChatStyle: {
    backgroundColor: palette.green1,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 20,
    position: 'absolute',
    right: 5,
    top: 0,
  },
  startChatFont: {
    fontFamily: typography['poppins-medium'],
    fontSize: 10,
    color: palette.white,
  },
})
