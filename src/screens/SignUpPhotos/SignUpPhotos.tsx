import React from 'react'
import { useState, useEffect } from 'react'
import { useMutation, useQuery, useQueryClient } from 'react-query'

import { updateUserProfile } from '../../fetchers/users'
import { TUser, TUserUpdateRequest } from '../../fetchers/users.types'
import { getUserImages, deleteUserImage } from '../../fetchers/user_images'
import { TUserImage } from '../../fetchers/user_images.types'
import ProgressBar from '../../components/ProgressBar'
import { REQUIRED_PHOTOS_QUANTITY } from '../../constants/photo'
import SignUpTemplate from '../../templates/SignUpTemplate'
import {
  SignUpPhotosContainer,
  SignUpPhotosTemplateSubtitle,
} from './SignUpPhotos.styled'

import UploadImage from '../../components/UploadImage/UploadImage'
import { translate } from '../../i18n'
import { SignUpPhotosProps } from './SignUpPhotos.props'
import { AppDispatch, getUserThunk, RootState, setUser } from '../../store'
import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux'
import { ampli } from '../../ampli'
import { addAuthBreadCrumbs } from '../../utils/sentry'

const SignUpPhotosScreen = ({ navigation }: SignUpPhotosProps) => {
  const queryClient = useQueryClient()
  const [progress, setProgress] = useState(5)
  const [loadingCompleted, setLoadingCompleted] = useState<boolean>(true)

  const { user } = useSelector((state: RootState) => state.auth)

  const { data: userImagesData } = useQuery<TUserImage[], Error>({
    queryKey: ['UserImages', user?.id],
    queryFn: () => getUserImages(user?.id),
  })
  const dispatch = useDispatch<AppDispatch>()
  const userImages =
    userImagesData?.filter((imageData) => !imageData.deleted) || []

  useEffect(() => {
    if (userImagesData && userImagesData.length > 0 && progress < 6) {
      setProgress(progress + 1)
    }
  }, [userImagesData])

  const { mutate: mutateDeleteUserImage, isLoading: loadingDeleteImage } =
    useMutation(async (id: string) => await deleteUserImage(id), {
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: ['UserImages', user?.id],
        })
        dispatch(getUserThunk())

        setLoadingCompleted(true)
      },
      onError: () => {
        setLoadingCompleted(true)
      },
    })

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
        dispatch(setUser(response))
        ampli.uploadPhotos()
        navigation.navigate(
          response.pending_signup_step || 'SIGN_UP_PROFILE_ANSWERS_SCREEN'
        )
      },
      onError: () => {
        setLoadingCompleted(true)
      },
    }
  )

  const handleImagesUpload = async () => {
    await mutateUpdateUserProfile({})
  }

  return (
    <>
      <SignUpTemplate
        title={translate('signupPhotos.useYourBestPhotos')}
        disabled={
          (userImages || []).length < REQUIRED_PHOTOS_QUANTITY ||
          loadingDeleteImage
        }
        closeIcon={false}
        loading={loadingUpdateUserProfile}
        onNextPress={handleImagesUpload}>
        <SignUpPhotosTemplateSubtitle>
          {translate('signupPhotos.justBeYourself')}
        </SignUpPhotosTemplateSubtitle>
        <SignUpPhotosContainer>
          <UploadImage
            showPrompt={false}
            showRequired={true}
            required={REQUIRED_PHOTOS_QUANTITY}
            onLoaded={async () => {
              await queryClient.invalidateQueries({
                queryKey: ['UserImages', user?.id],
              })
              addAuthBreadCrumbs(
                'SIGN_UP_PHOTOS_SCREEN',
                'upload',
                'Upload Photos'
              )
              dispatch(getUserThunk())
            }}
            onRemove={async (images: TUserImage[]) => {
              setLoadingCompleted(false)
              for (const image of images) {
                await mutateDeleteUserImage(image.id)
                addAuthBreadCrumbs(
                  'SIGN_UP_PHOTOS_SCREEN',
                  'remove',
                  'Upload Photos',
                  { image_id: image.id }
                )
              }
            }}
            userImages={userImages}
            loadingCompleted={loadingCompleted}
          />
        </SignUpPhotosContainer>
      </SignUpTemplate>

      <ProgressBar progress={progress} />
    </>
  )
}

export default SignUpPhotosScreen
