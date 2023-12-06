import React, { useRef } from 'react'
import { Alert, Keyboard, ScrollView } from 'react-native'
import { KeyboardAvoidingView, Platform, StyleSheet } from 'react-native'
import { useQuery } from 'react-query'
import { Text } from 'react-native-paper'
import Animated from 'react-native-reanimated'

import DiscoverProfile from '../../components/DiscoverProfile'
import InputChat from '../../components/InputChat'
import { useSendbirdContext } from '../../contexts/senbird'
import { ProfileProps } from './Profile.props'
import { ProfileContainer, ProfileCenteredText } from './Profile.styled'

import { TUser } from '../../fetchers/users.types'
import { captureException } from '../../utils/sentry'
import { SENTRY_LOG } from '../../constants/sentryLog'
import { translate } from '../../i18n'
import { useSelector } from 'react-redux'
import { RootState } from '../../store'
import { getUserProfile } from '../../fetchers/users'
import { SCREEN_HEIGHT } from '../../constants'

const ProfileScreen = ({ navigation }: ProfileProps) => {
  const { user: authUser } = useSelector((state: RootState) => state.auth)
  const { conversation } = useSelector((state: RootState) => state.matches)
  const inputChatRef = useRef()
  const conversationUserChat = conversation?.members?.find(
    (member) => member?.user_id !== authUser?.id
  )

  const { data: conversationUser } = useQuery<TUser, Error>({
    queryKey: ['UserProfile', conversationUserChat?.user_id],
    queryFn: () => getUserProfile(conversationUserChat?.user_id || ''),
    enabled: !!conversationUserChat,
  })

  const isDeleted =
    !conversationUserChat || (conversationUser && conversationUser.deleted)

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
    if (!conversationUser) {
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
    sendMessageByChannel(conversation?.channel_url, conversationUser, message)
    setTimeout(() => {
      navigation.navigate('CHATS_SCREEN')
      Keyboard.dismiss()
    }, 500)
  }

  if (!conversationUser && !isDeleted) {
    // TODO: loading
    return null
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
            <Text>
              {conversationUser?.first_name || 'User'} has deleted their account
            </Text>
          </ProfileCenteredText>
        </ProfileContainer>
      ) : (
        <>
          <ProfileContainer style={styles.profileContainer}>
            <ScrollView
              onMomentumScrollBegin={() => {
                inputChatRef?.current?.animateOut()
              }}
              onMomentumScrollEnd={() => {
                inputChatRef?.current?.animateIn()
              }}
              showsVerticalScrollIndicator={false}>
              <DiscoverProfile
                user={conversationUser}
                hideUserTitle
                hideHeartIcon
                hideLikeButton
              />
            </ScrollView>
          </ProfileContainer>
          {/* <ProfileInputContainer> */}

          <Animated.View>
            <InputChat
              ref={inputChatRef}
              isSendVisible={conversationUser ? true : false}
              onSend={(message: string) => {
                handleSend(message)
              }}
            />
          </Animated.View>

          {/* </ProfileInputContainer> */}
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
  profileContainer: {
    marginTop: -(SCREEN_HEIGHT * 0.09),
  },
})
