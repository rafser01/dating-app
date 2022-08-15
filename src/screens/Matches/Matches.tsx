import React from 'react'

import { useSelector } from 'react-redux'

import ChatList from '../../components/ChatList'
import { MessageListShimmer } from '../../components/MessageList/Shimmer'
import EmptySection from '../../components/EmptySection'

import { MatchesProps } from './Matches.props'
import { MatchesContainer, MatchesEmptyContainer } from './Matches.styled'
import MessageIcon from '../../assets/icons/message.png'
import { TConversation } from '../../fetchers/conversations.types'

import { AppDispatch, RootState } from '../../store'
import { ActivityIndicator } from '../../components/AccountModal/AccountModal.styled'
import { useDispatch } from 'react-redux'
import { getUserThunk } from '../../store/user'

import { useTheme } from 'styled-components'
import { translate } from '../../i18n'

const MatchesScreen = ({ navigation }: MatchesProps) => {
  const { conversations, isConversationsLoading, loading } = useSelector(
    (state: RootState) => state.matches
  )
  const { user, isUserFetchLoading } = useSelector(
    (state: RootState) => state.auth
  )
  const dispatch = useDispatch<AppDispatch>()

  const theme = useTheme()

  const handleChatPress = (conversation: TConversation) => {
    navigation.push('MESSAGES_NAVIGATOR', {
      conversation,
    })
  }

  if (!user) {
    // TODO: loading
    dispatch(getUserThunk())
    return <ActivityIndicator color={theme.colors['primary']} size={'large'} />
  }
  if (isUserFetchLoading) {
    return <ActivityIndicator color={theme.colors['primary']} size={'large'} />
  }
  if (isConversationsLoading || loading) return <MessageListShimmer />

  return (
    <MatchesContainer>
      {!conversations || conversations?.data?.length == 0 ? (
        <MatchesEmptyContainer>
          <EmptySection
            message={translate('matches.youAreNewHere')}
            image={MessageIcon}
            size={80}
          />
        </MatchesEmptyContainer>
      ) : (
        <ChatList
          authUser={user}
          conversations={conversations.data}
          onChatPress={handleChatPress}
        />
      )}
    </MatchesContainer>
  )
}

export default MatchesScreen
