import React from 'react'
import { useState } from 'react'
import UploadImage, { Photo } from '../../components/upload'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpTemplateSubtitle } from '../../templates/SignUpTemplate/SignUpTemplate.styled'
import { SignUpPhotosProps } from './SignUpPhotos.props'

const SignUpPhotosScreen = ({ navigation }: SignUpPhotosProps) => {
  const [disabled, setDisabled] = useState(true)

  const handlePhotos = (photos: Photo[]) => {
    console.log(`photos`, photos)
    setDisabled(photos.length === 6 ? false : true)
  }
  return (
    <SignUpTemplate
      title="Use your best photos & show who you are!"
      disabled={disabled}
      onNextPress={() => navigation.navigate('SIGN_UP_PROFILE_ANSWERS_SCREEN')}>
      <SignUpTemplateSubtitle>
        Just be yourself & show some personality! :)
      </SignUpTemplateSubtitle>
      <UploadImage qty={6} onLoaded={handlePhotos} />
    </SignUpTemplate>
  )
}

export default SignUpPhotosScreen
