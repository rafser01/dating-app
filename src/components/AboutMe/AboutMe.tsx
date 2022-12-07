import React, { useEffect, useState } from 'react'
import {
  TextInput,
  StyleSheet,
  NativeSyntheticEvent,
  TextInputEndEditingEventData,
} from 'react-native'
import { useMutation } from 'react-query'
import { useDebouncedCallback } from 'use-debounce'

import { updateUserProfile } from '../../fetchers/users'
import { TUserUpdateRequest } from '../../fetchers/users.types'

import { AboutMeContainer } from './AboutMe.styled'
import { theme } from '../../theme'
import { translate } from '../../i18n'
import { useSelector } from 'react-redux'
import { AppDispatch, getUserThunk, RootState } from '../../store'
import { useDispatch } from 'react-redux'

const AboutMe = () => {
  const { user } = useSelector((state: RootState) => state.auth)
  const dispatch = useDispatch<AppDispatch>()
  const [about, setAbout] = useState<string | null>('')
  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: () => {
        dispatch(getUserThunk())
      },
    }
  )

  const updateAboutMe = async (value: string) => {
    mutateUpdateUserProfile({
      about: value,
    })
  }
  useEffect(() => {
    if (user?.about) {
      setAbout(user?.about)
    }
  }, [])

  const updateState = (value: string) => {
    if (value) {
      setAbout(value)
    }
  }

  const debounced = useDebouncedCallback((value: string) => {
    updateState(value)
    updateAboutMe(value)
  }, 1000)

  const handleEvent = (
    e: NativeSyntheticEvent<TextInputEndEditingEventData>
  ) => {
    updateAboutMe(e?.nativeEvent?.text)
  }
  return (
    <AboutMeContainer valid={!!user?.about && user?.about !== ''}>
      <TextInput
        defaultValue={about || ''}
        multiline={true}
        placeholder={translate('common.enterAboutMe')}
        textAlignVertical="top"
        textAlign="left"
        onEndEditing={handleEvent}
        onChange={(e) => debounced(e.nativeEvent.text)}
        onBlur={handleEvent}
        style={styles.textInputStyle}
        selectionColor={theme.colors.primary}
        returnKeyType="done"
      />
    </AboutMeContainer>
  )
}

export default AboutMe

const styles = StyleSheet.create({
  textInputStyle: { fontSize: 16, minHeight: 80 },
})
