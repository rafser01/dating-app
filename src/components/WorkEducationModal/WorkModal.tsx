import React, { useRef, useState } from 'react'
import { Modal, TextInput, Text, Pressable, View } from 'react-native'
import ActionSheet from 'react-native-actionsheet'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { IconButton } from 'react-native-paper'
import { useMutation, useQueryClient } from 'react-query'

import useOnceCall from '../../hooks/use-one-call/use-one-call'
import { updateUserProfile } from '../../fetchers/users'
import { TUserUpdateRequest } from '../../fetchers/users.types'

import Margin from '../Margin'
import { theme } from '../../theme'
import {
  WorkEducationContainer,
  WorkEducationContainerText,
  IconRightButton,
  styles,
} from './WorkEducation.styled'
import RightIcon from '../../assets/icons/right-icon.png'
import { useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../../store'
import { useDispatch } from 'react-redux'
import { getUserThunk } from '../../store/user'

const WorkModal = () => {
  const queryClient = useQueryClient()
  const { top } = useSafeAreaInsets()
  const [showModal, setShowModal] = useState<boolean>(false)
  const [jobTitle, setJobTitle] = useState<string | null>(null)
  const [company, setCompany] = useState<string | null>(null)
  const dispatch = useDispatch<AppDispatch>()
  const { user } = useSelector((state: RootState) => state.auth)

  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: () => {
        setShowModal(false)
        queryClient.invalidateQueries(['UserProfile', user?.id])
        dispatch(getUserThunk())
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
    updateWork()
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
      <View style={styles.rowCenter}>
        <WorkEducationContainerText valid={isValid}>
          {(jobTitle && company && `${jobTitle} at ${company}`) || 'Add job'}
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
        <View style={styles.rowCenter}>
          <TouchableOpacity onPress={onRequestClose}>
            <IconButton
              icon="arrow-left"
              color={theme.colors.primary}
              size={24}
              onPress={onRequestClose}
            />
          </TouchableOpacity>
          <Text style={styles.addJobStyle}>Add job</Text>
          <Pressable
            onPress={updateWork}
            disabled={!jobTitle || !company}
            style={styles.addContainer}>
            <Text
              style={[
                {
                  color:
                    !jobTitle || !company
                      ? theme.colors.disabled
                      : theme.colors.black,
                },
                styles.addText,
              ]}>
              Add
            </Text>
          </Pressable>
        </View>
        <View style={styles.yourTitleContainer}>
          <TextInput
            placeholder="Your title"
            placeholderTextColor={theme.colors.grey3}
            value={jobTitle || ''}
            textAlign="left"
            onChangeText={setJobTitle}
            style={styles.yourTitleTextInput}
          />
          <TextInput
            placeholder="Company (or just industry)"
            placeholderTextColor={theme.colors.grey3}
            value={company || ''}
            onChangeText={setCompany}
            style={styles.companyTextInput}
          />
        </View>
      </Modal>
    </WorkEducationContainer>
  )
}

export default WorkModal
