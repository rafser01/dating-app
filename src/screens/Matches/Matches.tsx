import React from 'react'

import { useSelector } from 'react-redux'

import ChatList from '../../components/ChatList'
import { MessageListShimmer } from '../../components/MessageList/Shimmer'
import EmptySection from '../../components/EmptySection'

import { MatchesProps } from './Matches.props'
import { MatchesContainer, MatchesEmptyContainer } from './Matches.styled'
import { TConversation } from '../../fetchers/conversations.types'

import { AppDispatch, RootState } from '../../store'
import { ActivityIndicator } from '../../components/AccountModal/AccountModal.styled'
import { useDispatch } from 'react-redux'
import { getUserThunk } from '../../store/user'

import { useTheme } from 'styled-components'
import { translate } from '../../i18n'
import { setConversation } from '../../store/matches'
import { Image, StyleSheet } from 'react-native'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants'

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
    dispatch(setConversation(conversation))
    navigation.push('MESSAGES_NAVIGATOR')
  }

  if (!user) {
    // TODO: loading
    dispatch(getUserThunk())
    return <ActivityIndicator color={theme.colors['primary']} size={'large'} />
  }
  if (isUserFetchLoading && !conversations?.data?.length) {
    return <ActivityIndicator color={theme.colors['primary']} size={'large'} />
  }
  if ((isConversationsLoading || loading) && !conversations?.data?.length)
    return <MessageListShimmer />

  return (
    <MatchesContainer>
      {!conversations || conversations?.data?.length == 0 ? (
        <MatchesEmptyContainer style={styles.emptyContainer}>
          <EmptySection
            message={translate('matches.youAreNewHere')}
            Image={
              <Image
                source={require('../../assets/icons/Matches_empty.png')}
                style={{
                  width: SCREEN_WIDTH * 0.6,
                  height: SCREEN_HEIGHT * 0.3,
                }}
              />
            }
            description={translate('matches.emptyMatchesDescription')}
          />
        </MatchesEmptyContainer>
      ) : (
        <ChatList authUser={user} onChatPress={handleChatPress} />
      )}
    </MatchesContainer>
  )
}

export default MatchesScreen
const styles = StyleSheet.create({
  emptyContainer: { alignSelf: 'center', marginTop: SCREEN_HEIGHT * 0.11 },
})
