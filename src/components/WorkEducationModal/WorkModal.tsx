import React, { useRef, useState } from 'react'
import { Modal, TextInput, Text, Pressable, View } from 'react-native'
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
import {
  WorkEducationContainer,
  WorkEducationContainerText,
  IconRightButton,
} from './WorkEducation.styled'
import { SCREEN_WIDTH } from '../../constants/layout'
import RightIcon from '../../assets/icons/right-icon.png'
import messageHandler from '../../utils/message-handler'

const WorkModal = () => {
  const queryClient = useQueryClient()
  const { top } = useSafeAreaInsets()
  const [showModal, setShowModal] = useState<boolean>(false)
  const [jobTitle, setJobTitle] = useState<string | null>(null)
  const [company, setCompany] = useState<string | null>(null)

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
    if (user?.occupation && user?.occupation !== '') {
      setJobTitle(user?.occupation)
    }
    if (user?.company && user?.company !== '') {
      setCompany(user?.company)
    }
  }, !!user)

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const actionSheet: any = useRef()

  const onUpdateWork = () => {
    setShowModal(true)
  }

  const onRequestClose = () => {
    setShowModal(false)
  }

  const updateWork = async () => {
    if (jobTitle !== '' || company !== '') {
      await mutateUpdateUserProfile({
        occupation: jobTitle,
        company: company,
      })
    }
  }

  const showActionSheet = () => {
    actionSheet?.current.show()
  }

  const isValid = !!jobTitle || !!company
  const optionArray = isValid ? ['Update', 'Cancel'] : ['Add', 'Cancel']

  return (
    <WorkEducationContainer valid={isValid} onPress={showActionSheet}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
        <WorkEducationContainerText valid={isValid}>
          {jobTitle && company && `${jobTitle} at ${company}`}
          {jobTitle && !!company && `${jobTitle}`}
          {!!jobTitle && company && `${company}`}
          {!!jobTitle && !!company && 'Add job'}
        </WorkEducationContainerText>
        <IconRightButton source={RightIcon} />
      </View>

      <ActionSheet
        ref={actionSheet}
        title={
          isValid
            ? 'Would you like to update your job title?'
            : 'Would you like to add your job title?'
        }
        options={optionArray}
        cancelButtonIndex={1}
        tintColor="#000"
        onPress={(index) => {
          if (index === 0) {
            onUpdateWork()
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
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <TouchableOpacity onPress={onRequestClose}>
            <IconButton
              icon="arrow-left"
              color={theme.colors.primary}
              size={24}
              onPress={onRequestClose}
            />
          </TouchableOpacity>
          <Text
            style={{
              color: 'black',
              fontWeight: 'bold',
              fontSize: 16,
              alignSelf: 'center',
            }}>
            Add job
          </Text>
          <Pressable
            onPress={updateWork}
            disabled={!jobTitle || !company}
            style={{
              height: 40,
              width: 60,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 10,
            }}>
            <Text
              style={{
                color: !jobTitle || !company ? theme.colors.disabled : 'black',
                fontWeight: 'bold',
                fontSize: 16,
              }}>
              Add
            </Text>
          </Pressable>
        </View>
        <View
          style={{
            flex: 1,
            backgroundColor: '#f6f6f6',
          }}>
          <TextInput
            placeholder="Your title"
            value={jobTitle || ''}
            textAlign="left"
            onChangeText={setJobTitle}
            style={{
              height: 40,
              width: SCREEN_WIDTH * 0.9,
              marginHorizontal: SCREEN_WIDTH * 0.05,
              backgroundColor: 'white',
              paddingVertical: 10,
              paddingHorizontal: 20,
              borderRadius: 20,
              color: 'black',
              fontSize: 16,
              marginVertical: 20,
            }}
          />
          <TextInput
            placeholder="Company (or just industry)"
            value={company || ''}
            multiline={true}
            onChangeText={setCompany}
            style={{
              height: 40,
              width: SCREEN_WIDTH * 0.9,
              marginHorizontal: SCREEN_WIDTH * 0.05,
              backgroundColor: 'white',
              paddingVertical: 10,
              paddingHorizontal: 20,
              borderRadius: 20,
              color: 'black',
              fontSize: 16,
            }}
          />
        </View>
      </Modal>
    </WorkEducationContainer>
  )
}

export default WorkModal
