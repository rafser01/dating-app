import React from 'react'
import { useState } from 'react'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpLocationProps } from './SignUpLocation.props'
import { useEffect } from 'react'
import {
  SignUpLocationContainer,
  SignUpLocationError,
} from './SignUpLocation.styled'
import { PermissionHandler } from '../../utils/permission-handler'
import { useUserContext } from '../../contexts/user/user.context'

const SignUpLocationScreen = ({ navigation }: SignUpLocationProps) => {
  const [isLocationEnabled, setIsLocationEnabled] = useState<boolean>(false)
  const { updateUserLocation, loadingUpdateUser, location } = useUserContext()
  console.log(`location`, location)
  useEffect(() => {
    (async () => {
      const permission = await PermissionHandler.requestLocationPermission()
      setIsLocationEnabled(permission)
    })()
  })

  const handleUserLocation = async () => {
    if (isLocationEnabled) {
      updateUserLocation()
      navigation.navigate('SIGN_UP_GENDER_SCREEN')
    } else {
      navigation.navigate('SIGN_UP_GENDER_SCREEN')
    }
  }

  return (
    <>
      <SignUpTemplate
        title="Enable location"
        disabled={false}
        onNextPress={handleUserLocation}
        loading={loadingUpdateUser}>
        <SignUpLocationContainer>
          {!isLocationEnabled && (
            <SignUpLocationError>
              You&apos;ll need to enable your location in order to use Gather
            </SignUpLocationError>
          )}
        </SignUpLocationContainer>
      </SignUpTemplate>
    </>
  )
}

export default SignUpLocationScreen
