import { findIndex } from 'lodash'
import React, { useState } from 'react'
import { useEffect } from 'react'
import OverlappingImages from '../../components/OverlappingImages'
import { useAuthContext } from '../../contexts/auth'
import { useConversationContext } from '../../contexts/conversation'
import { useSendbirdContext } from '../../contexts/senbird'
import { useUserImageContext, useUserImages } from '../../contexts/user-image'
import { ConversationMember } from '../../models/conversation-member.model'
import { ItsAMatchProps } from './ItsAMatch.props'
import {
  ItsAMatchContainer,
  ItsAMatchTitle,
  ItsAMatchText,
  ItsAMatchOverlappingImageContent,
  ItsAMatchButton,
  ItsAMatchButtonStart,
} from './ItsAMatch.styled'
import * as Amplitude from 'expo-analytics-amplitude'
import { AMPLITUDE_MATCH_EVENT } from '../../constants/amplitude'

const ItsAMatch = ({ navigation, route }: ItsAMatchProps) => {
  const { user } = useAuthContext()
  const { getUserImages } = useUserImageContext()
  const { setCurrentUserChannel } = useSendbirdContext()
  const { getConversations, conversations, setSelectedUser } =
    useConversationContext()
  const { matchedUser, from, channel_id } = route.params
  const userImages = useUserImages(user?.id)
  const matchedImages = useUserImages(matchedUser.id)
  const [memberMatched, setMemberMatched] = useState<ConversationMember>()

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-extra-semi
    ;(async () => {
      Amplitude.logEventAsync(AMPLITUDE_MATCH_EVENT)
      await getConversations()
    })()
  }, [])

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

  useEffect(() => {
    if (userImages.length === 0) {
      getUserImages(user?.id)
    }
    if (matchedImages.length === 0) {
      getUserImages(matchedUser.id)
    }
  }, [matchedImages])

  const handleChat = async () => {
    await getConversations()
    if (memberMatched) {
      if (memberMatched.channel_url) {
        setCurrentUserChannel(memberMatched.channel_url)
      }
      if (channel_id) {
        setCurrentUserChannel(channel_id)
      }
      setSelectedUser(memberMatched.user_id)
      navigation.push('MESSAGES_NAVIGATOR', { user: memberMatched })
    }
  }

  return (
    <ItsAMatchContainer>
      <ItsAMatchTitle>{`It's a match!`}</ItsAMatchTitle>
      <ItsAMatchText>You and {matchedUser.first_name} matched!</ItsAMatchText>
      <ItsAMatchOverlappingImageContent>
        {userImages.length > 0 && matchedImages.length > 0 && (
          <OverlappingImages
            sources={[userImages[0].url, matchedImages[0].url]}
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
