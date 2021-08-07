import React, { useEffect } from 'react'
import { useState } from 'react'
import ChatList from '../../components/ChatList'
import { useAuthContext } from '../../contexts/auth'
import { useConversationContext } from '../../contexts/conversation'
import { useSendbirdContext } from '../../contexts/senbird'
import { ConversationMember } from '../../models/conversation-member.model'
import { MatchesProps } from './Matches.props'
import { MatchesContainer } from './Matches.styled'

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
  }, [conversations])

  const handleChatPress = (user: ConversationMember) => {
    if (user.channel_url) setCurrentUserChannel(user.channel_url)
    setSelectedUser(user.user_id)
    navigation.push('MESSAGES_NAVIGATOR', { user })
  }

  return (
    <MatchesContainer>
      <ChatList users={matchList} onChatPress={handleChatPress} />
    </MatchesContainer>
  )
}

export default MatchesScreen
