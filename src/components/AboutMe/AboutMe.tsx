import React from 'react'
import { TextInput } from 'react-native'
import { useMutation, useQuery, useQueryClient } from 'react-query'

import { updateUserProfile, getMe } from '../../fetchers/users'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'

import { AboutMeContainer } from './AboutMe.styled'
import { theme } from '../../theme'
import messageHandler from '../../utils/message-handler'

const AboutMe = () => {
  const queryClient = useQueryClient()
  const { data: user } = useQuery<TUser, Error>(['Me'], () => getMe())

  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['UserProfile', user?.id])
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        messageHandler.danger(JSON.stringify(err.response.data), false)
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
        style={{
          fontSize: 16,
        }}
        selectionColor={theme.colors.primary}
      />
    </AboutMeContainer>
  )
}

export default AboutMe
