import React from 'react'
import { useState } from 'react'
import UploadImage from '../../components/UploadImage'
import {
  PHOTOS_QUANTITY,
  REQUIRED_PHOTOS_QUANTITY,
} from '../../constants/photo'
import { useAuthContext } from '../../contexts/auth'
import { useUserContext } from '../../contexts/user'
import { useUserImageContext } from '../../contexts/user-image'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { UploadImageType } from '../../types/upload-image'
import { SignUpPhotosProps } from './SignUpPhotos.props'
import {
  SignUpPhotosContainer,
  SignUpPhotosTemplateSubtitle,
} from './SignUpPhotos.styled'

const SignUpPhotosScreen = ({ navigation }: SignUpPhotosProps) => {
  const { uploadImages, uploadImagesLoading } = useUserImageContext()
  const { setInCompletedSession } = useAuthContext()
  const [disabled, setDisabled] = useState(true)
  const [images, setImages] = useState<UploadImageType[]>([])
  const { updateUserProfile } = useUserContext()

  const handlePhotos = (photos: UploadImageType[]) => {
    setDisabled(photos.length >= REQUIRED_PHOTOS_QUANTITY ? false : true)
    setImages(photos)
  }

  const handleImagesUpload = async () => {
    updateUserProfile({
      pending_signup_step: 'SIGN_UP_PROFILE_ANSWERS_SCREEN',
    })
    await uploadImages(images).then(() => {
      setInCompletedSession('SIGN_UP_PROFILE_ANSWERS_SCREEN')
      navigation.navigate('SIGN_UP_PROFILE_ANSWERS_SCREEN')
    })
  }

  return (
    <SignUpTemplate
      title="Use your best photos & show who you are!"
      disabled={disabled}
      loading={uploadImagesLoading}
      onNextPress={handleImagesUpload}>
      <SignUpPhotosTemplateSubtitle>
        Just be yourself & show some personality! :)
      </SignUpPhotosTemplateSubtitle>
      <SignUpPhotosContainer>
        <UploadImage
          qty={PHOTOS_QUANTITY}
          required={REQUIRED_PHOTOS_QUANTITY}
          onLoaded={handlePhotos}
        />
      </SignUpPhotosContainer>
    </SignUpTemplate>
  )
}

export default SignUpPhotosScreen
