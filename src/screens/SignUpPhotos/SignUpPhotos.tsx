import React from 'react'
import { useState, useEffect } from 'react'
import { useMutation, useQuery, useQueryClient } from 'react-query'
import * as Amplitude from 'expo-analytics-amplitude'

import { getMe, updateUserProfile } from '../../fetchers/users'
import { TUser, TUserUpdateRequest } from '../../fetchers/users.types'
import {
  getUserImages,
  uploadImages,
  deleteUserImage,
} from '../../fetchers/user_images'
import { TUserImage, TUploadImageType } from '../../fetchers/user_images.types'
import ProgressBar from '../../components/ProgressBar'
import {
  PHOTOS_QUANTITY,
  REQUIRED_PHOTOS_QUANTITY,
} from '../../constants/photo'
import SignUpTemplate from '../../templates/SignUpTemplate'
import messageHandler from '../../utils/message-handler'
import { SignUpPhotosProps } from './SignUpPhotos.props'
import {
  SignUpPhotosContainer,
  SignUpPhotosTemplateSubtitle,
} from './SignUpPhotos.styled'
import { UploadImageType } from '../../types/upload-image'

import UploadImage from '../../components/UploadImage/UploadImage'
import { AMPLITUDE_UPLOAD_PHOTOS } from '../../constants/amplitude'

const SignUpPhotosScreen = ({ navigation }: SignUpPhotosProps) => {
  const queryClient = useQueryClient()
  const [progress, setProgress] = useState(5)
  const [loadingCompleted, setLoadingCompleted] = useState<boolean>(true)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [alertImagesRequirement, setAlertImagesRequirement] =
    useState<boolean>(false)

  const { data: user } = useQuery<TUser, Error>(['Me'], () => getMe())

  const { data: userImagesData } = useQuery<TUserImage[], Error>(
    ['UserImages', user?.id],
    () => getUserImages(user?.id)
  )

  useEffect(() => {
    if (userImagesData && userImagesData.length > 0 && progress < 6) {
      setProgress(progress + 1)
    }
  }, [userImagesData])

  const {
    mutate: mutateUpdateUserProfile,
    isLoading: loadingUpdateUserProfile,
  } = useMutation(
    (body: TUserUpdateRequest) =>
      updateUserProfile({
        ...body,
        pending_signup_step: 'SIGN_UP_PROFILE_ANSWERS_SCREEN',
      }),
    {
      onSuccess: (response: TUser) => {
        Amplitude.logEventAsync(AMPLITUDE_UPLOAD_PHOTOS)
        navigation.navigate(
          response.pending_signup_step || 'SIGN_UP_PROFILE_ANSWERS_SCREEN'
        )
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        messageHandler.danger(JSON.stringify(err.response.data), false)
      },
    }
  )

  const { mutate: mutateUploadImages, isLoading: loadingUploadImages } =
    useMutation((body: TUploadImageType[]) => uploadImages(body), {
      onSuccess: () => {
        queryClient.invalidateQueries(['UserImages', user?.id])
        queryClient.invalidateQueries(['Me'])
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        messageHandler.danger(JSON.stringify(err.response.data), false)
      },
    })

  const { mutate: mutateDeleteUserImage, isLoading: loadingDeleteImage } =
    useMutation((id: string) => deleteUserImage(id), {
      onSuccess: () => {
        queryClient.invalidateQueries(['UserImages', user?.id])
        queryClient.invalidateQueries(['Me'])
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        messageHandler.danger(JSON.stringify(err.response.data), false)
      },
    })

  const handleImagesUpload = async () => {
    await mutateUpdateUserProfile({})
  }

  return (
    <>
      <SignUpTemplate
        title="Use your best photos & show who you are!"
        disabled={
          (userImagesData || []).length < REQUIRED_PHOTOS_QUANTITY ||
          loadingUploadImages ||
          loadingDeleteImage
        }
        loading={loadingUpdateUserProfile}
        onNextPress={handleImagesUpload}>
        <SignUpPhotosTemplateSubtitle>
          Just be yourself & show some personality! :)
        </SignUpPhotosTemplateSubtitle>
        <SignUpPhotosContainer>
          <UploadImage
            showPrompt={false}
            showRequired={true}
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
            userImages={userImagesData}
            loadingCompleted={loadingCompleted}
            setAlertImagesRequirement={setAlertImagesRequirement}
          />
        </SignUpPhotosContainer>
      </SignUpTemplate>

      <ProgressBar progress={progress} />
    </>
  )
}

export default SignUpPhotosScreen
