import React from 'react'
import { TextInput, StyleSheet } from 'react-native'
import { useMutation, useQuery, useQueryClient } from 'react-query'

import { updateUserProfile, getMe } from '../../fetchers/users'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'

import { AboutMeContainer } from './AboutMe.styled'
import { theme } from '../../theme'
import { translate } from '../../i18n'

const AboutMe = () => {
  const queryClient = useQueryClient()
  const { data: user } = useQuery<TUser, Error>(['Me'], () => getMe())

  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['UserProfile', user?.id])
      },
    }
  )

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const updateAboutMe = async (e: any) => {
    const value = e.nativeEvent.text
    if (value && value !== '') {
      await mutateUpdateUserProfile({
        about: value,
      })
    }
  }

  return (
    <AboutMeContainer valid={!!user?.about && user?.about !== ''}>
      <TextInput
        defaultValue={user?.about || ''}
        multiline={true}
        placeholder={translate('common.enterAboutMe')}
        textAlignVertical="top"
        textAlign="left"
        onEndEditing={updateAboutMe}
        onBlur={updateAboutMe}
        style={styles.textInputStyle}
        selectionColor={theme.colors.primary}
        returnKeyType="done"
      />
    </AboutMeContainer>
  )
}

export default AboutMe

const styles = StyleSheet.create({
  textInputStyle: { fontSize: 16 },
})
