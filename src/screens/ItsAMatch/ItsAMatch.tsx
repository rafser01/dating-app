import { findIndex } from 'lodash'
import React, { useState } from 'react'
import { useEffect } from 'react'
import { useQuery } from 'react-query'

import { getMe } from '../../fetchers/users'
import { TUser } from '../../fetchers/users.types'
import { getConversations } from '../../fetchers/conversations'
import {
  TConversationResponse,
  TConversationMember,
} from '../../fetchers/conversations.types'
import OverlappingImages from '../../components/OverlappingImages'
import { useSendbirdContext } from '../../contexts/senbird'
import { ItsAMatchProps } from './ItsAMatch.props'
import {
  ItsAMatchContainer,
  ItsAMatchTitle,
  ItsAMatchText,
  ItsAMatchOverlappingImageContent,
  ItsAMatchButton,
  ItsAMatchButtonStart,
} from './ItsAMatch.styled'

const ItsAMatch = ({ navigation, route }: ItsAMatchProps) => {
  const { matchedUser, from, channel_id } = route.params
  const { data: user } = useQuery<TUser, Error>(['Me'], () => getMe())

  const { setCurrentUserChannel } = useSendbirdContext()

  const { data: conversationsData } = useQuery<TConversationResponse, Error>(
    ['Conversations'],
    () => getConversations()
    // {
    //   refetchInterval: 2000,
    //   refetchIntervalInBackground: true,
    // }
  )
  const conversations = conversationsData?.data || []

  const [memberMatched, setMemberMatched] = useState<TConversationMember>()

  useEffect(() => {
    if (conversations.length > 0) {
      conversations.forEach((user, index) => {
        if (user.members) {
          const memberIndex = findIndex(user.members, {
            user_id: matchedUser.id,
          })
          const conversationMember = conversations[index].members[memberIndex]
          if (conversationMember) {
            setMemberMatched(conversationMember)
          }
        }
      })
    }
  }, [conversations])

  const handleChat = async () => {
    if (memberMatched) {
      if (memberMatched.channel_url) {
        setCurrentUserChannel(memberMatched.channel_url)
      }
      if (channel_id) {
        setCurrentUserChannel(channel_id)
      }
      navigation.push('MESSAGES_NAVIGATOR', { conversationUser: matchedUser })
    }
  }

  return (
    <ItsAMatchContainer>
      <ItsAMatchTitle>{`It's a match!`}</ItsAMatchTitle>
      <ItsAMatchText>You and {matchedUser.first_name} matched!</ItsAMatchText>
      <ItsAMatchOverlappingImageContent>
        {user?.avatar_url && matchedUser.avatar_url && (
          <OverlappingImages
            sources={[user?.avatar_url, matchedUser.avatar_url]}
            size={120}
          />
        )}
      </ItsAMatchOverlappingImageContent>
      <ItsAMatchButton
        onPress={() => {
          if (from) {
            navigation.navigate(from)
          } else {
            navigation.goBack()
          }
        }}>
        Keep Matching
      </ItsAMatchButton>
      <ItsAMatchButtonStart onPress={handleChat}>
        Start the chat
      </ItsAMatchButtonStart>
    </ItsAMatchContainer>
  )
}

export default ItsAMatch
