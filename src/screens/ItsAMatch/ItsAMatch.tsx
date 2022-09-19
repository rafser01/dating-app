import React, { useEffect, useState } from 'react'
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
import { translate } from '../../i18n'

const ItsAMatch = ({ navigation, route }: ItsAMatchProps) => {
  const { conversationUser, channelUrl, from } = route.params
  const { user } = useSelector((state: RootState) => state.auth)
  const [isLoader, setLoader] = useState<boolean>(false)
  const { isConversationsLoading } = useSelector(
    (state: RootState) => state.matches
  )
  const {
    data: conversation,
    isLoading: isMatchedConversationLoading,
    isError,
    error,
    refetch,
  } = useQuery<TConversation, Error>(['Conversation', channelUrl], () =>
    getConversation(channelUrl)
  )

  const fetchAgain = async () => {
    setLoader(true)
    await refetch()
    setLoader(false)
  }

  useEffect(() => {
    if (isMatchedConversationLoading == false && !conversation) {
      fetchAgain()
    }
  }, [isMatchedConversationLoading])

  const goToChat = async () => {
    if (isError) {
      Alert.alert(`Conversation Error`, error.message)
      return
    }
    if (conversation) {
      navigation.push('MESSAGES_NAVIGATOR', { conversation })
    } else {
      Alert.alert(
        translate('itsAMatch.conversationError'),
        translate('itsAMatch.conversationNotFound')
      )
    }
  }
  const matchedUserAvatar = conversationUser?.images?.filter(
    (item) => !item.deleted && item.visible
  )[0]?.url
  const avatarMe = user?.images?.filter(
    (item) => !item.deleted && item.visible
  )[0]?.url
  return (
    <ItsAMatchContainer>
      <ItsAMatchTitle>{translate('itsAMatch.youMatched')}</ItsAMatchTitle>
      <ItsAMatchOverlappingImageContent>
        {user?.avatar_url && conversationUser.avatar_url && (
          <OverlappingImages
            sources={[
              avatarMe || user?.avatar_url,
              matchedUserAvatar || conversationUser?.avatar_url,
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
        {translate('itsAMatch.keepMatching')}
      </ItsAMatchButton>
      {isConversationsLoading ||
      isMatchedConversationLoading ||
      isLoader ||
      !conversation ? (
        <LoaderContainer>
          <Loader color="white" size={24} />
        </LoaderContainer>
      ) : (
        <ItsAMatchButtonStart onPress={goToChat}>
          {translate('itsAMatch.startTheChat')}
        </ItsAMatchButtonStart>
      )}
    </ItsAMatchContainer>
  )
}

export default ItsAMatch
