import React from 'react'
import { useState } from 'react'
import UploadImage from '../../components/UploadImage'
import { useUserImageContext } from '../../contexts/user-image'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { UploadImageType } from '../../types/upload-image'
import { SignUpPhotosProps } from './SignUpPhotos.props'
import { SignUpPhotosTemplateSubtitle } from './SignUpPhotos.styled'

const SignUpPhotosScreen = ({ navigation }: SignUpPhotosProps) => {
  const { uploadImages, uploadImagesLoading } = useUserImageContext()
  const [disabled, setDisabled] = useState(true)
  const [images, setImages] = useState<UploadImageType[]>([])

  const handlePhotos = (photos: UploadImageType[]) => {
    setDisabled(photos.length === 6 ? false : true)
    setImages(photos)
  }

  const handleImagesUpload = async () => {
    await uploadImages(images)
    navigation.navigate('SIGN_UP_PROFILE_ANSWERS_SCREEN')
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
      <UploadImage qty={6} onLoaded={handlePhotos} />
    </SignUpTemplate>
  )
}

export default SignUpPhotosScreen
