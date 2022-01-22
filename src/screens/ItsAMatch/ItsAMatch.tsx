import { findIndex } from 'lodash'
import React, { useState } from 'react'
import { useEffect } from 'react'
import { useQuery } from 'react-query'

import { getMe } from '../../fetchers/users'
import { TUser } from '../../fetchers/users.types'
import { getUserImages } from '../../fetchers/user_images'
import { TUserImage } from '../../fetchers/user_images.types'
import { getConversations } from '../../fetchers/conversations'
import {
  TConversationResponse,
  TConversationMember,
} from '../../fetchers/conversations.types'
import { USER_IMAGES } from '../../constants/storage'
import OverlappingImages from '../../components/OverlappingImages'
import { useSendbirdContext } from '../../contexts/senbird'
import { ItsAMatchProps } from './ItsAMatch.props'
import { storage } from '../../utils/storage'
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

  const { data: userImagesData } = useQuery<TUserImage[], Error>(
    ['UserImages', user?.id],
    () => getUserImages(user?.id)
  )

  const [userImages, setUserImages] = useState<TUserImage[] | null>()

  const { data: matchedUserImages } = useQuery<TUserImage[], Error>(
    ['UserImages', matchedUser.id],
    () => getUserImages(matchedUser.id)
  )

  useEffect(() => {
    const getImagesFromStore = async () => {
      const storeImages: TUserImage[] | null = await storage?.getObject(
        USER_IMAGES
      )
      if (storeImages) {
        setUserImages(storeImages)
      } else {
        userImagesData && setUserImages(userImagesData)
      }
    }
    getImagesFromStore()
  }, [user, userImagesData])

  const { setCurrentUserChannel } = useSendbirdContext()

  const { data: conversationsData } = useQuery<TConversationResponse, Error>(
    ['Conversations'],
    () => getConversations()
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
      navigation.push('MESSAGES_NAVIGATOR', { user: memberMatched })
    }
  }

  return (
    <ItsAMatchContainer>
      <ItsAMatchTitle>{`It's a match!`}</ItsAMatchTitle>
      <ItsAMatchText>You and {matchedUser.first_name} matched!</ItsAMatchText>
      <ItsAMatchOverlappingImageContent>
        {(userImages || []).length > 0 &&
          (matchedUserImages || []).length > 0 && (
            <OverlappingImages
              sources={[
                (userImages || [])[0].url,
                (matchedUserImages || [])[0].url,
              ]}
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
