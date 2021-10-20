import React, { useEffect } from 'react'
import { useState } from 'react'
import ChatList from '../../components/ChatList'
import EmptySection from '../../components/EmptySection'
import { useAuthContext } from '../../contexts/auth'
import { useConversationContext } from '../../contexts/conversation'
import { useSendbirdContext } from '../../contexts/senbird'
import { ConversationMember } from '../../models/conversation-member.model'
import { MatchesProps } from './Matches.props'
import { MatchesContainer, MatchesEmptyContainer } from './Matches.styled'
import MessageIcon from '../../assets/icons/message.png'
import { Pressable, Text } from 'react-native'

const MatchesScreen = ({ navigation }: MatchesProps) => {
  const { getConversations, conversations, setSelectedUser } =
    useConversationContext()
  const { user } = useAuthContext()
  const { setCurrentUserChannel } = useSendbirdContext()
  const [matchList, setMatchList] = useState<ConversationMember[]>([])

  useEffect(() => {
    if (conversations.length === 0) {
      (async () => {
        await getConversations()
      })()
    } else {
      if (user) {
        const matches = conversations.map(conversation => {
          const member = conversation.members.find(
            userMatch => userMatch.user_id !== user.id
          )
          if (member) member.channel_url = conversation.channel_url
          return member!
        })
        setMatchList(matches)
      }
    }
  }, [...conversations])

  const handleChatPress = (user: ConversationMember) => {
    if (user.channel_url) setCurrentUserChannel(user.channel_url)
    setSelectedUser(user.user_id)
    navigation.push('MESSAGES_NAVIGATOR', { user })
  }

  const Pressed = () => {
    navigation.navigate('MESSAGES_NAVIGATOR', {})
  }

  return (
    <MatchesContainer>
      {matchList.length === 0 ? (
        <MatchesEmptyContainer>
          <EmptySection
            message="You’re new here! No messages yet. Keep liking people to start chatting!"
            image={MessageIcon}
            size={80}
          />
          <Pressable
            onPress={Pressed}
            style={{
              backgroundColor: 'purple',
              alignSelf: 'center',
              padding: 10,
            }}>
            <Text style={{ color: 'white' }}>User Chats</Text>
          </Pressable>
        </MatchesEmptyContainer>
      ) : (
        <ChatList users={matchList} onChatPress={handleChatPress} />
      )}
    </MatchesContainer>
  )
}

export default MatchesScreen
