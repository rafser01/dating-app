import React, { useEffect } from 'react'
import { View } from 'react-native'
import { Avatar } from 'react-native-paper'
import {
  ChatItemContainer,
  ChatItemTextContainer,
  ChatItemTitle,
  ChatItemMessage,
} from '../ChatItem/ChatItem.styled'
import { ChatItemProps } from './ChatItem.props'
import Divider from '../Divider'
import { useUserImageContext } from '../../contexts/user-image'

const ChatItem = ({ user, onSelected }: ChatItemProps) => {
  const { getUserImages, usersImages } = useUserImageContext()
  const avatar =
    usersImages[user.id] &&
    usersImages[user.id].length > 0 &&
    usersImages[user.id][0].url

  useEffect(() => {
    if (!usersImages[user.id]) {
      (async () => {
        await getUserImages(user.id)
      })()
    }
  }, [usersImages])

  const handleSelected = () => {
    onSelected(user)
  }

  return (
    <View>
      <ChatItemContainer onPress={handleSelected}>
        {avatar && (
          <Avatar.Image
            size={60}
            source={{
              uri: avatar,
            }}
          />
        )}
        <ChatItemTextContainer>
          <ChatItemTitle read={false}>
            {user.first_name} {user.last_name}
          </ChatItemTitle>
          <ChatItemMessage read={false}>
            You invited {user.first_name} to start the chat.
            {/* {chat.lastMessage
              ? chat.lastMessage
              : `You invited ${chat.firstName} to start the chat.`} */}
          </ChatItemMessage>
        </ChatItemTextContainer>
      </ChatItemContainer>
      <Divider mt={7.5} ml={12} mr={11} />
    </View>
  )
}

export default ChatItem
