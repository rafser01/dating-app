import React, { memo, useEffect } from 'react'
import { StyleSheet, TouchableOpacity } from 'react-native'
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
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants'

const CHAT_ITEM_HEIGHT = SCREEN_HEIGHT * 0.108

const ChatItem = ({
  authUser,
  conversation,
  onSelected,
  unread_message_count,
}: ChatItemProps) => {
  const { user } = useSelector((state: RootState) => state.auth)
  const { setUser } = useSendbirdContext()
  const currentConversation = conversation
  const lastMessage = currentConversation?.last_message
  const otherUser = currentConversation?.members.find(
    (member) => member?.user_id !== authUser.id
  )
  const isDeleted = !otherUser

  useEffect(() => {
    if (user) {
      setUser(user)
    }
  }, [user?.id])

  return (
    <Animated.View style={{ height: CHAT_ITEM_HEIGHT }}>
      {!isDeleted && (
        <>
          <TouchableOpacity
            activeOpacity={0.99}
            style={styles.chatItemContainer}
            onPress={onSelected}>
            {otherUser && (
              <ChatItemAvatar
                hasStarIcon={conversation?.isSuperLike}
                conversationMember={otherUser}
              />
            )}
            <Box style={styles.content}>
              <RestyleText
                fontFamily={typography['poppins-medium']}
                style={styles.nickNameStyle}>
                {otherUser?.nickname}
              </RestyleText>
              {lastMessage && (
                <RestyleText
                  numberOfLines={1}
                  style={
                    lastMessage?.message
                      ?.toLowerCase()
                      .includes('start the chat') || unread_message_count > 0
                      ? styles.unSeenLastMsgStyle
                      : styles.lastMsgStyle
                  }>
                  {lastMessage?.message
                    ?.toLowerCase()
                    .includes('start the chat')
                    ? `Start the chat with ${otherUser?.nickname}`
                    : lastMessage?.message || ''}
                </RestyleText>
              )}
            </Box>
            {lastMessage?.message?.toLowerCase().includes('start the chat') && (
              <Box style={styles.startChatStyle}>
                <RestyleText style={styles.startChatFont}>
                  {translate('matches.startChat')}
                </RestyleText>
              </Box>
            )}
          </TouchableOpacity>
          <Divider size={0.5} mt={7.5} ml={12} mr={11} />
        </>
      )}
    </Animated.View>
  )
}

export default memo(ChatItem, (preProps, newProps) => {
  if (preProps.authUser.id != newProps.authUser.id) {
    return false
  } else if (
    preProps.conversation?.last_message?.message !=
    newProps?.conversation?.last_message?.message
  ) {
    return false
  } else if (preProps?.unread_message_count != newProps?.unread_message_count) {
    return false
  } else {
    return true
  }
})

const styles = StyleSheet.create({
  nickNameStyle: {
    fontSize: 18,
    fontFamily: typography['poppins-medium'],
  },
  lastMsgStyle: {
    fontSize: 14,
    marginTop: 3,
    fontFamily: typography['poppins'],
    color: palette.grey8,
  },
  unSeenLastMsgStyle: {
    fontSize: 14,
    marginTop: 3,
    fontFamily: typography['poppins-medium'],
    color: palette.black,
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
  content: { width: '70%', marginLeft: 15, justifyContent: 'center' },
  chatItemContainer: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    marginTop: 15,
    width: SCREEN_WIDTH,
  },
})
