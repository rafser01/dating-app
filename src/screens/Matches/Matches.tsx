import React, { useEffect } from 'react'
import { useState } from 'react'
import { View } from 'react-native'
import { useTheme } from 'styled-components'
import ChatList from '../../components/ChatList'
import { useAuthContext } from '../../contexts/auth'
import { useConversationContext } from '../../contexts/conversation'
import { useSendbirdContext } from '../../contexts/senbird'
import { ConversationMember } from '../../models/conversation-member.model'
import { MatchesProps } from './Matches.props'

const MatchesScreen = ({ navigation }: MatchesProps) => {
  const theme = useTheme()
  const { getConversations, conversations, updateSelectedUser } =
    useConversationContext()
  const { user } = useAuthContext()
  const { setCurrentUserChannel } = useSendbirdContext()
  const [matchList, setMatchList] = useState<ConversationMember[] | []>([])

  useEffect(() => {
    if (!conversations || conversations.length === 0) {
      (async () => {
        await getConversations()
      })()
    } else {
      if (user) {
        const matches = conversations.map(conversation => {
          const member = conversation.members.filter(
            userMatch => userMatch.user_id !== user.id
          )[0]
          member.channel_url = conversation.channel_url
          return member
        })
        setMatchList(matches)
      }
    }
  }, [conversations])

  const handleChat = (user: ConversationMember) => {
    navigation.push('MESSAGES_NAVIGATOR', {
      user,
    })
    updateSelectedUser(user.user_id)
    user.channel_url && setCurrentUserChannel(user.channel_url)
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ChatList users={matchList} onChatPress={handleChat} />
    </View>
  )
}

export default MatchesScreen
