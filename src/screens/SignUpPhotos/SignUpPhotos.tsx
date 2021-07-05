import React from 'react'
import { useState } from 'react'
import UploadImage, { UploadImagePhoto } from '../../components/UploadImage'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpPhotosProps } from './SignUpPhotos.props'
import { SignUpPhotosTemplateSubtitle } from './SignUpPhotos.styled'

const SignUpPhotosScreen = ({ navigation }: SignUpPhotosProps) => {
  const [disabled, setDisabled] = useState(true)

  const handlePhotos = (photos: UploadImagePhoto[]) => {
    setDisabled(photos.length === 6 ? false : true)
  }
  return (
    <SignUpTemplate
      title="Use your best photos & show who you are!"
      disabled={disabled}
      onNextPress={() => navigation.navigate('SIGN_UP_PROFILE_ANSWERS_SCREEN')}>
      <SignUpPhotosTemplateSubtitle>
        Just be yourself & show some personality! :)
      </SignUpPhotosTemplateSubtitle>
      <UploadImage qty={6} onLoaded={handlePhotos} />
    </SignUpTemplate>
  )
}

export default SignUpPhotosScreen
