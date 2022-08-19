/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from 'react'
import { SafeAreaView, ScrollView } from 'react-native'
import styled from 'styled-components/native'
import { useMutation, useQuery, useQueryClient } from 'react-query'

import { getMe } from '../../../fetchers/users'
import { TUser } from '../../../fetchers/users.types'
import {
  getUserImages,
  uploadImages,
  deleteUserImage,
} from '../../../fetchers/user_images'
import {
  TUserImage,
  TUploadImageType,
} from '../../../fetchers/user_images.types'
import { getUserQuotes, upsertUserQuote } from '../../../fetchers/user_quotes'
import {
  TUserQuote,
  TUpsertUserQuoteRequest,
} from '../../../fetchers/user_quotes.types'
import Text from '../../../components/Text'
import UploadImage from '../../../components/UploadImage'
import ProfileAnswers from '../../../components/ProfileAnswers'
import {
  PHOTOS_QUANTITY,
  REQUIRED_PHOTOS_QUANTITY,
  REQUIRED_PHOTOS_QUANTITY_TEXT,
} from '../../../constants/photo'
import {
  REQUIRED_ANSWERS_QUANTITY,
  REQUIRED_ANSWERS_QUANTITY_TEXT,
} from '../../../constants/answer'
import AboutMe from '../../../components/AboutMe/AboutMe'
import EducationModal from '../../../components/WorkEducationModal/EducationModal'
import WorkModal from '../../../components/WorkEducationModal/WorkModal'

import { SettingTitleText } from '../Settings.styled'
import { UploadImageType } from '../../../types/upload-image'
import { translate } from '../../../i18n'

const Content = styled.View`
  padding: 0px 20px;
  margin-bottom: 100px;
`

const StyledText = styled(Text)`
  margin-top: 15px;
`

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SettingsEditProfile = (Props: any) => {
  const queryClient = useQueryClient()
  const [loadingCompleted, setLoadingCompleted] = useState<boolean>(true)

  const { data: user } = useQuery<TUser, Error>(['Me'], () => getMe())

  const { data: userImagesData } = useQuery<TUserImage[], Error>(
    ['UserImages', user?.id],
    () => getUserImages(user?.id)
  )

  const userImages =
    userImagesData?.filter((imageData) => !imageData.deleted) || []

  const { data: userQuotesData } = useQuery<TUserQuote[], Error>(
    ['UserQuotes', user?.id],
    () => getUserQuotes(user?.id)
  )

  const { mutate: mutateUpsertUserQuote } = useMutation(
    (body: TUpsertUserQuoteRequest) => upsertUserQuote(body),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['UserQuotes', user?.id])
      },
    }
  )

  const { mutate: mutateUploadImages } = useMutation(
    (body: TUploadImageType[]) => uploadImages(body),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['UserImages', user?.id])
        queryClient.invalidateQueries(['Me'])
        setLoadingCompleted(true)
      },
      onError: () => {
        setLoadingCompleted(true)
      },
    }
  )

  const { mutate: mutateDeleteUserImage } = useMutation(
    (id: string) => deleteUserImage(id),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['UserImages', user?.id])
        queryClient.invalidateQueries(['Me'])
        setLoadingCompleted(true)
      },
      onError: () => {
        setLoadingCompleted(true)
      },
    }
  )

  const [alertImagesRequirement, setAlertImagesRequirement] =
    useState<boolean>(false)

  return (
    <SafeAreaView>
      <ScrollView>
        <Content>
          {(userImages.length < REQUIRED_PHOTOS_QUANTITY ||
            (userQuotesData &&
              userQuotesData.length < REQUIRED_ANSWERS_QUANTITY)) && (
            <StyledText size={12} align="center" color="font">
              {translate('settings.requiresImagesAndResponse', {
                REQUIRED_PHOTOS_QUANTITY_TEXT,
                REQUIRED_ANSWERS_QUANTITY_TEXT,
              })}
            </StyledText>
          )}
          {alertImagesRequirement && (
            <StyledText size={12} align="center" color="font">
              {translate('settings.requiresUserImages', {
                REQUIRED_PHOTOS_QUANTITY_TEXT,
              })}
            </StyledText>
          )}
          <SettingTitleText>{translate('settings.myPhotos')}</SettingTitleText>
          {userImages && (
            <UploadImage
              showPrompt={false}
              showRequired={false}
              qty={PHOTOS_QUANTITY}
              required={REQUIRED_PHOTOS_QUANTITY}
              onLoaded={async (images: UploadImageType[]) => {
                setLoadingCompleted(false)
                await mutateUploadImages(
                  images.map((image: UploadImageType) => {
                    return {
                      id: image.id,
                      uri: image.uri,
                      orderIndex: image.orderIndex,
                      visible: image.visible,
                      remote: image.remote,
                    }
                  })
                )
              }}
              onRemove={async (images: UploadImageType[]) => {
                for await (const image of images) {
                  await mutateDeleteUserImage(image.id)
                }
              }}
              showMessage={(isDisable) => {
                // pass
              }}
              userImages={userImages}
              loadingCompleted={loadingCompleted}
              setAlertImagesRequirement={setAlertImagesRequirement}
            />
          )}
          <SettingTitleText>
            {translate('settings.profileAnswers')}
          </SettingTitleText>
          {userQuotesData && userQuotesData.length > 0 && (
            <ProfileAnswers
              showRequired={false}
              answers={userQuotesData}
              onUserQuotesChange={async (quote: TUpsertUserQuoteRequest) => {
                await mutateUpsertUserQuote(quote)
              }}
              onDisabled={(isDisable) => {
                // pass
              }}
            />
          )}
          <SettingTitleText>{translate('settings.aboutMe')}</SettingTitleText>
          <AboutMe />
          <SettingTitleText>
            {translate('settings.myWorkAndEducation')}
          </SettingTitleText>
          <WorkModal />
          <EducationModal />
        </Content>
      </ScrollView>
    </SafeAreaView>
  )
}

export default SettingsEditProfile
