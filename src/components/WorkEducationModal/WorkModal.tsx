import React, { useState } from 'react'
import { Modal, TextInput, Text, Pressable, View } from 'react-native'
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
import { translate } from '../../i18n'

const WorkModal = () => {
  const queryClient = useQueryClient()
  const { top } = useSafeAreaInsets()
  const [showModal, setShowModal] = useState<boolean>(false)
  const [jobTitle, setJobTitle] = useState<string>()
  const [company, setCompany] = useState<string>()
  const dispatch = useDispatch<AppDispatch>()
  const { user } = useSelector((state: RootState) => state.auth)

  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: () => {
        setShowModal(false)
        queryClient.invalidateQueries({ queryKey: ['UserProfile', user?.id] })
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

  const isValid = !!jobTitle || !!company
  const workText = isValid
    ? `${jobTitle ? jobTitle : ''}${company ? ` at ${company}` : ''}`
    : 'Add job'

  return (
    <WorkEducationContainer valid={isValid} onPress={onUpdateWork}>
      <View style={styles.rowCenter}>
        <WorkEducationContainerText valid={isValid}>
          {workText}
        </WorkEducationContainerText>
        <IconRightButton source={RightIcon} />
      </View>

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
          <Text style={styles.addJobStyle}>
            {translate('workEducationModal.addJob')}
          </Text>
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
              {translate('workEducationModal.add')}
            </Text>
          </Pressable>
        </View>
        <View style={styles.yourTitleContainer}>
          <TextInput
            placeholder={translate('workEducationModal.yourTitle')}
            placeholderTextColor={theme.colors.grey3}
            value={jobTitle || ''}
            textAlign="left"
            onChangeText={setJobTitle}
            style={styles.yourTitleTextInput}
          />
          <TextInput
            placeholder={translate('workEducationModal.companyPlaceholder')}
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
