import React from 'react'
import { useState } from 'react'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpLocationProps } from './SignUpLocation.props'
import * as Location from 'expo-location'
import { useEffect } from 'react'
import {
  SignUpLocationContainer,
  SignUpLocationError,
} from './SignUpLocation.styled'
import { PermissionHandler } from '../../utils/permission-handler'

import messageHandler from '../../utils/message-handler'
import { useUserContext } from '../../contexts/user/user.context'

const SignUpLocationScreen = ({ navigation }: SignUpLocationProps) => {
  const [isLocationEnabled, setIsLocationEnabled] = useState<boolean>(false)
  const { updateUserProfile, loadingUpdateUser } = useUserContext()

  useEffect(() => {
    (async () => {
      const permission = await PermissionHandler.requestLocationPermission()
      setIsLocationEnabled(permission)
    })()
  })

  const handleUserLocation = async () => {
    if (isLocationEnabled) {
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      })
      const { latitude, longitude } = location.coords
      await updateUserProfile({
        latitude: latitude.toString(),
        longitude: longitude.toString(),
      })
        .then(() => {
          navigation.navigate('SIGN_UP_GENDER_SCREEN')
        })
        .catch(err => {
          messageHandler.danger(err.message, false)
        })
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
