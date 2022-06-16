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
  LoaderContainer,
} from './ItsAMatch.styled'
import { useSelector } from 'react-redux'
import { RootState } from '../../store'
import Loader from '../../components/Loader'
import { Alert } from 'react-native'

const ItsAMatch = ({ navigation, route }: ItsAMatchProps) => {
  const { conversationUser, channelUrl, from } = route.params
  const { user } = useSelector((state: RootState) => state.auth)
  const { isConversationsLoading } = useSelector(
    (state: RootState) => state.matches
  )

  const {
    data: conversation,
    isLoading: IsMatchedConversationLoading,
    isError,
    error,
  } = useQuery<TConversation, Error>(['Conversation', channelUrl], () =>
    getConversation(channelUrl)
  )

  const goToChat = async () => {
    if (isError) {
      Alert.alert(`Conversation Error`, error.message)
      return
    }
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
      {isConversationsLoading || IsMatchedConversationLoading ? (
        <LoaderContainer>
          <Loader color="white" size={24} />
        </LoaderContainer>
      ) : (
        <ItsAMatchButtonStart onPress={goToChat}>
          Start the chat
        </ItsAMatchButtonStart>
      )}
    </ItsAMatchContainer>
  )
}

export default ItsAMatch
