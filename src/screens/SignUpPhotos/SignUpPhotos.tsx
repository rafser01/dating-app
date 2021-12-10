import React from 'react'
import { useState, useEffect } from 'react'
import { View } from 'react-native'
import UploadImage from '../../components/UploadImage'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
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
  const [progress, setProgress] = useState(5)
  const { updateUserProfile } = useUserContext()

  useEffect(() => {
    if (images && progress < 6) {
      setProgress(progress + 1)
    }
  }, [images])

  const handlePhotos = (photos: UploadImageType[]) => {
    setDisabled(photos.length >= REQUIRED_PHOTOS_QUANTITY ? false : true)
    setImages(photos)
  }

  const handleImagesUpload = async () => {
    await uploadImages(images)
    await updateUserProfile({
      pending_signup_step: 'SIGN_UP_PROFILE_ANSWERS_SCREEN',
    })
    setInCompletedSession('SIGN_UP_PROFILE_ANSWERS_SCREEN')
    navigation.navigate('SIGN_UP_PROFILE_ANSWERS_SCREEN')
  }

  return (
    <>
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

      <View
        style={{
          width: SCREEN_WIDTH,
          height: 5,
          backgroundColor: '#ddd',
          position: 'absolute',
          top: SCREEN_HEIGHT * 0.08,
        }}>
        <View
          style={{
            width: SCREEN_WIDTH * (progress / 8),
            height: 5,
            backgroundColor: '#842BD7',
          }}></View>
      </View>
    </>
  )
}

export default SignUpPhotosScreen
