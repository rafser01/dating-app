import React from 'react'
import { useState, useEffect } from 'react'
import { useMutation } from 'react-query'

import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'
import { TUploadImageType } from '../../fetchers/user_images.types'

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

import UploadImageSignUp from '../../components/UploadImage/UploadImageSignUp'
import { uploadImages } from '../../fetchers/user_images'
import { updateUserProfile } from '../../fetchers/users'

const SignUpPhotosScreen = ({ navigation }: SignUpPhotosProps) => {
  const [disabled, setDisabled] = useState(true)
  const [images, setImages] = useState<UploadImageType[]>([])
  const [progress, setProgress] = useState(5)

  useEffect(() => {
    if (images && progress < 6) {
      setProgress(progress + 1)
    }
  }, [images])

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
    useMutation((images: TUploadImageType[]) => uploadImages(images), {
      onSuccess: async () => {
        await mutateUpdateUserProfile({})
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        messageHandler.danger(JSON.stringify(err.response.data), false)
      },
    })

  const handlePhotos = (photos: UploadImageType[]) => {
    setDisabled(photos.length >= REQUIRED_PHOTOS_QUANTITY ? false : true)
    setImages(photos)
  }

  const handleImagesUpload = async () => {
    await mutateUploadImages(images)
  }

  return (
    <>
      <SignUpTemplate
        title="Use your best photos & show who you are!"
        disabled={disabled}
        loading={loadingUpdateUserProfile || loadingUploadImages}
        onNextPress={handleImagesUpload}>
        <SignUpPhotosTemplateSubtitle>
          Just be yourself & show some personality! :)
        </SignUpPhotosTemplateSubtitle>
        <SignUpPhotosContainer>
          <UploadImageSignUp
            qty={PHOTOS_QUANTITY}
            required={REQUIRED_PHOTOS_QUANTITY}
            onLoaded={handlePhotos}
          />
        </SignUpPhotosContainer>
      </SignUpTemplate>

      <ProgressBar progress={progress} />
    </>
  )
}

export default SignUpPhotosScreen
