import React from 'react'
import { useQuery } from 'react-query'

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
import { useSelector } from 'react-redux'
import { RootState } from '../../store'

const ItsAMatch = ({ navigation, route }: ItsAMatchProps) => {
  const { conversationUser, channelUrl, from } = route.params
  const { user } = useSelector((state: RootState) => state.auth)

  const { data: conversation } = useQuery<TConversation, Error>(
    ['Conversation', channelUrl],
    () => getConversation(channelUrl)
  )

  const goToChat = async () => {
    if (conversation) {
      navigation.push('MESSAGES_NAVIGATOR', { conversation })
    } else {
      console.error("No conversation, can't go to chat")
      console.error({ channelUrl, conversation, route })
    }
  }

  return (
    <ItsAMatchContainer>
      <ItsAMatchTitle>You matched!</ItsAMatchTitle>
      <ItsAMatchOverlappingImageContent>
        {user?.avatar_url && conversationUser.avatar_url && (
          <OverlappingImages
            sources={[user?.avatar_url, conversationUser.avatar_url]}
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
