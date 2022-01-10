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

const MatchesScreen = ({ navigation }: MatchesProps) => {
  const {
    getConversations,
    conversations,
    setSelectedUser,
    setSelectedAvatar,
  } = useConversationContext()
  const { user } = useAuthContext()
  const { setCurrentUserChannel } = useSendbirdContext()
  const [matchList, setMatchList] = useState<ConversationMember[]>([])

  useEffect(() => {
    if (conversations.length > 0 && user) {
      const matches = conversations.map((conversation) => {
        const member = conversation.members.find((userMatch) => {
          return userMatch.user_id !== user.id
        })
        if (member) {
          member.channel_url = conversation.channel_url
        }
        // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
        return member!
      })

      setMatchList(matches.filter((match) => match !== undefined))
    }
  }, [...conversations])

  useEffect(() => {
    const refetchData = navigation.addListener('focus', async () => {
      await getConversations()
    })
    return refetchData
  }, [navigation])

  const handleChatPress = (
    user: ConversationMember,
    avatar: string | false | null
  ) => {
    if (user.channel_url) setCurrentUserChannel(user.channel_url)
    setSelectedUser(user.user_id)
    setSelectedAvatar(avatar)
    navigation.push('MESSAGES_NAVIGATOR', { user, avatar })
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
        </MatchesEmptyContainer>
      ) : (
        <ChatList users={matchList} onChatPress={handleChatPress} />
      )}
    </MatchesContainer>
  )
}

export default MatchesScreen
