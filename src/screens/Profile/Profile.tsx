import React, { useEffect, useRef, useState } from 'react'
import { Alert, Keyboard } from 'react-native'
import { KeyboardAvoidingView, Platform, StyleSheet } from 'react-native'

import { Text } from 'react-native-paper'
import Animated from 'react-native-reanimated'

import DiscoverProfile from '../../components/DiscoverProfile'
import InputChat from '../../components/InputChat'
import { useSendbirdContext } from '../../contexts/senbird'
import { ProfileProps } from './Profile.props'
import { ProfileContainer, ProfileCenteredText } from './Profile.styled'

import { RecommendedUser, TUser } from '../../fetchers/users.types'
import { captureException } from '../../utils/sentry'
import { SENTRY_LOG } from '../../constants/sentryLog'
import { translate } from '../../i18n'
import { useSelector } from 'react-redux'
import { RootState } from '../../store'

import { Box } from '../../components/Box'

import { dynamicCSS } from '../../utils/styleUtils'
import { isEqual } from 'lodash'
import { FullScreenLoader } from '../../components/Loader/FullScreenLoader'

const ProfileScreen = ({ navigation }: ProfileProps) => {
  const {
    user: authUser,
    users,
    matchedUserQuotes,
  } = useSelector((state: RootState) => state.auth)
  const { conversation } = useSelector((state: RootState) => state.matches)
  const inputChatRef = useRef()
  const conversationUserChat = conversation?.members?.find(
    (member) => member?.user_id !== authUser?.id
  )
  const u = (users && users[conversationUserChat?.user_id || '']) || null
  const [user, setUser] = useState<RecommendedUser>(
    u && matchedUserQuotes ? { ...u, quotes: matchedUserQuotes[u?.id] } : null
  )
  useEffect(() => {
    if (
      !conversationUserChat ||
      !users ||
      !matchedUserQuotes ||
      !conversationUserChat?.user_id
    )
      return
    const u = {
      ...users[conversationUserChat.user_id],
      quotes: matchedUserQuotes[conversationUserChat?.user_id],
    } as TUser
    if (!isEqual(user, u)) {
      setUser(u)
    }
  }, [users, matchedUserQuotes])

  const isDeleted = !conversationUserChat || (user && user.deleted)

  const { sendMessageByChannel } = useSendbirdContext()

  const handleSend = (message: string) => {
    if (!conversation) {
      Alert.alert(translate('common.conversationNotFound'))
      captureException(
        new Error('conversation not found'),
        SENTRY_LOG.CONVERSATION_NOT_FOUND,
        ''
      )
      return
    }
    if (!user) {
      Alert.alert(translate('common.conversationUserNotFound'))
      captureException(
        new Error('conversationUser not found'),
        SENTRY_LOG.CONVERSATION_USER_NOT_FOUND,
        ''
      )
      return
    }
    if (!message) {
      return
    }
    sendMessageByChannel(conversation?.channel_url, user, message)
    setTimeout(() => {
      navigation.navigate('CHATS_SCREEN')
      Keyboard.dismiss()
    }, 500)
  }
  if (
    !user ||
    !matchedUserQuotes ||
    (matchedUserQuotes && user && user.id && !user?.quotes)
  ) {
    return <FullScreenLoader />
  }
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.flex}
      contentContainerStyle={styles.flex}
      keyboardVerticalOffset={90}>
      {isDeleted ? (
        <ProfileContainer>
          <ProfileCenteredText>
            <Text>{user?.first_name || 'User'} has deleted their account</Text>
          </ProfileCenteredText>
        </ProfileContainer>
      ) : (
        <>
          <Box style={styles.container}>
            <DiscoverProfile
              user={user}
              hideUserTitle
              hideHeartIcon
              hideLikeButton
              from="message"
            />
          </Box>

          <Animated.View style={dynamicCSS('zIndex', 1)}>
            <InputChat
              ref={inputChatRef}
              isSendVisible={user ? true : false}
              onSend={(message: string) => {
                handleSend(message)
              }}
            />
          </Animated.View>
        </>
      )}
    </KeyboardAvoidingView>
  )
}

export default ProfileScreen

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
})
