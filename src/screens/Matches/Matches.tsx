import React, { useEffect } from 'react'
import { useState } from 'react'
import { View } from 'react-native'
import { useTheme } from 'styled-components'
import ChatList from '../../components/ChatList'
import { useAuthContext } from '../../contexts/auth'
import { useConversationContext } from '../../contexts/conversation'
import { User } from '../../models'
import { MatchesProps } from './Matches.props'

const MatchesScreen = ({ navigation }: MatchesProps) => {
  const theme = useTheme()
  const { getConversations, conversations } = useConversationContext()
  const { user } = useAuthContext()
  const [matchList, setMatchList] = useState<User[] | []>([])

  useEffect(() => {
    if (!conversations || conversations.length === 0) {
      (async () => {
        await getConversations()
      })()
    } else {
      if (user) {
        const matches = conversations.map(
          conversation =>
            conversation.users.filter(userMatch => userMatch.id !== user.id)[0]
        )
        setMatchList(matches)
      }
    }
  }, [conversations])

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ChatList
        users={matchList}
        onChatPress={(user: User) => {
          navigation.push('MESSAGES_NAVIGATOR', {
            user,
          })
        }}
      />
    </View>
  )
}

export default MatchesScreen
