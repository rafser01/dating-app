import React, { useRef, useState } from 'react'
import {
  KeyboardAvoidingView,
  Modal,
  TextInput,
  Text,
  Pressable,
} from 'react-native'
import ActionSheet from 'react-native-actionsheet'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { IconButton } from 'react-native-paper'
import { useMutation, useQuery, useQueryClient } from 'react-query'

import useOnceCall from '../../hooks/use-one-call/use-one-call'
import { updateUserProfile, getMe } from '../../fetchers/users'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'

import Margin from '../Margin'
import { theme } from '../../theme'
import { AboutMeContainer, AboutMeContainerText } from './AboutMeModal.styled'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { manualKeyboardOffset } from '../../utils/keyboard-offset'
import messageHandler from '../../utils/message-handler'

const AboutMeModal = () => {
  const { top } = useSafeAreaInsets()
  const queryClient = useQueryClient()

  const [showModal, setShowModal] = useState<boolean>(false)
  const [aboutMe, setAboutMe] = useState<string | null>(null)

  const { data: user } = useQuery<TUser, Error>(['Me'], () => getMe())

  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: () => {
        setShowModal(false)
        queryClient.invalidateQueries(['UserProfile', user?.id])
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        messageHandler.danger(JSON.stringify(err.response.data), false)
      },
    }
  )

  useOnceCall(async () => {
    if (user?.about) {
      setAboutMe(user?.about)
    }
  }, !!user?.about)

  const onUpdateAboutMe = () => {
    setShowModal(true)
  }

  const onRequestClose = () => {
    setShowModal(false)
  }

  const updateAboutMe = async () => {
    if (aboutMe) {
      await mutateUpdateUserProfile({
        about: aboutMe,
      })
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const actionSheet: any = useRef()
  const optionArray = ['Update', 'Cancel']

  const showActionSheet = () => {
    actionSheet?.current.show()
  }

  return (
    <AboutMeContainer
      valid={!!aboutMe && aboutMe !== ''}
      onPress={showActionSheet}>
      <AboutMeContainerText valid={!!aboutMe && aboutMe !== ''}>
        {aboutMe || 'A little about you...'}
      </AboutMeContainerText>

      <ActionSheet
        ref={actionSheet}
        title="Would you like to update your about me?"
        options={optionArray}
        cancelButtonIndex={1}
        tintColor="#000"
        onPress={(index) => {
          if (index === 0) {
            onUpdateAboutMe()
          } else {
            return
          }
        }}
      />

      <Modal
        visible={showModal}
        animated={true}
        onRequestClose={onRequestClose}
        animationType="slide">
        <Margin mt={`${top}px`} />
        <TouchableOpacity onPress={onRequestClose}>
          <IconButton
            icon="arrow-left"
            color={theme.colors.primary}
            size={24}
            onPress={onRequestClose}
          />
        </TouchableOpacity>
        <KeyboardAvoidingView
          style={{
            flex: 1,
            marginHorizontal: SCREEN_WIDTH * 0.05,
          }}
          behavior="height"
          keyboardVerticalOffset={manualKeyboardOffset()}>
          <TextInput
            value={aboutMe || ''}
            multiline={true}
            placeholder="Enter your about me..."
            textAlignVertical="top"
            textAlign="left"
            onChangeText={setAboutMe}
            placeholderTextColor="white"
            style={{
              height: SCREEN_HEIGHT * 0.3,
              width: SCREEN_WIDTH * 0.9,
              backgroundColor: theme.colors.primary,
              padding: 20,
              borderRadius: 20,
              color: 'white',
              fontSize: 16,
            }}
          />
          <Pressable
            disabled={!aboutMe}
            onPress={updateAboutMe}
            style={{
              height: 40,
              width: 80,
              alignItems: 'center',
              justifyContent: 'center',
              marginVertical: 20,
              marginLeft: 'auto',
              borderRadius: 10,
            }}>
            <Text
              style={{
                color: !aboutMe ? theme.colors.disabled : theme.colors.primary,
                fontWeight: 'bold',
                fontSize: 16,
              }}>
              Done
            </Text>
          </Pressable>
        </KeyboardAvoidingView>
      </Modal>
    </AboutMeContainer>
  )
}

export default AboutMeModal
