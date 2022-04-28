import React from 'react'
import { useQuery } from 'react-query'

import { getMe } from '../../fetchers/users'
import { TUser } from '../../fetchers/users.types'
import { getConversation } from '../../fetchers/conversations'
import { TConversation } from '../../fetchers/conversations.types'
import OverlappingImages from '../../components/OverlappingImages'
import { ItsAMatchProps } from './ItsAMatch.props'
import {
  ItsAMatchContainer,
  ItsAMatchTitle,
  ItsAMatchOverlappingImageContent,
  ItsAMatchButton,
  ItsAMatchButtonStart,
} from './ItsAMatch.styled'

const ItsAMatch = ({ navigation, route }: ItsAMatchProps) => {
  const { conversationUser, channelUrl, from } = route.params
  const { data: authUser } = useQuery<TUser, Error>(['Me'], () => getMe())

  const { data: conversation } = useQuery<TConversation, Error>(
    ['Conversation', channelUrl],
    () => getConversation(channelUrl)
  )

  const goToChat = async () => {
    if (conversation) {
      navigation.push('MESSAGES_NAVIGATOR', { conversation })
    }
  }

  return (
    <ItsAMatchContainer>
      <ItsAMatchTitle>You matched!</ItsAMatchTitle>
      <ItsAMatchOverlappingImageContent>
        {authUser?.avatar_url && conversationUser.avatar_url && (
          <OverlappingImages
            sources={[authUser?.avatar_url, conversationUser.avatar_url]}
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
      <ItsAMatchButtonStart onPress={goToChat}>
        Start the chat
      </ItsAMatchButtonStart>
    </ItsAMatchContainer>
  )
}

export default ItsAMatch
