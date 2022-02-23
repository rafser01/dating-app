import React, { useEffect } from 'react'
import { useState } from 'react'
import { useQuery } from 'react-query'

import { getMe } from '../../fetchers/users'
import { TUser } from '../../fetchers/users.types'
import { getConversations } from '../../fetchers/conversations'
import {
  TConversationResponse,
  TConversationMember,
} from '../../fetchers/conversations.types'

import ChatList from '../../components/ChatList'
import EmptySection from '../../components/EmptySection'

import { useSendbirdContext } from '../../contexts/senbird'
import { MatchesProps } from './Matches.props'
import { MatchesContainer, MatchesEmptyContainer } from './Matches.styled'
import MessageIcon from '../../assets/icons/message.png'

const MatchesScreen = ({ navigation, setLastUnreadMessages }: MatchesProps) => {
  const { data: user } = useQuery<TUser, Error>(['Me'], () => getMe())
  const { data: conversationsData, refetch: refetchConversations } = useQuery<
    TConversationResponse,
    Error
  >(['Conversations'], () => getConversations())

  useEffect(() => {
    const refetchData = navigation.addListener(
      'focus',
      async () => await refetchConversations()
    )
    return refetchData
  }, [navigation])

  const { setCurrentUserChannel, updateSendBirdCredentials } =
    useSendbirdContext()
  const [matchList, setMatchList] = useState<TConversationMember[]>([])

  useEffect(() => {
    const channels = conversationsData?.data
    const sbAppId = conversationsData?.sb_app_id
    const sbUserAccessToken = conversationsData?.sb_user_access_token
    if (channels && channels.length > 0 && user) {
      const matches = channels.map((conversation) => {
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
    if (sbAppId && sbUserAccessToken) {
      updateSendBirdCredentials({
        sb_app_id: sbAppId,
        sb_user_access_token: sbUserAccessToken,
      })
    }
  }, [conversationsData, user])

  const handleChatPress = (
    conversationUser: TUser,
    channelUrl: string | undefined
  ) => {
    if (channelUrl) setCurrentUserChannel(channelUrl)
    navigation.push('MESSAGES_NAVIGATOR', {
      conversationUser: conversationUser,
    })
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
        <ChatList
          users={matchList}
          onChatPress={handleChatPress}
          setLastUnreadMessages={setLastUnreadMessages}
        />
      )}
    </MatchesContainer>
  )
}

export default MatchesScreen
