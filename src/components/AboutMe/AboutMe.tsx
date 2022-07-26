import React from 'react'
import { TextInput, StyleSheet } from 'react-native'
import { useMutation, useQuery, useQueryClient } from 'react-query'

import { updateUserProfile, getMe } from '../../fetchers/users'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'

import { AboutMeContainer } from './AboutMe.styled'
import { theme } from '../../theme'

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

  const updateAboutMe = async (value: string) => {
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
        placeholder="Enter your about me..."
        textAlignVertical="top"
        textAlign="left"
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        onEndEditing={async (e: any) => {
          const value = e.nativeEvent.text
          await updateAboutMe(value)
        }}
        style={styles.textInputStyle}
        selectionColor={theme.colors.primary}
      />
    </AboutMeContainer>
  )
}

export default AboutMe

const styles = StyleSheet.create({
  textInputStyle: { fontSize: 16 },
})
