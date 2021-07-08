import React from 'react'
import { useState } from 'react'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpLocationProps } from './SignUpLocation.props'
import * as Location from 'expo-location'
import { useEffect } from 'react'
import { SignUpLocationError } from './SignUpLocation.styled'
import { PermissionHandler } from '../../utils/permission-handler'

import userService from '../../api/user'
import { useHttp } from '../../hooks/use-http/use-http'
import messageHandler from '../../utils/message-handler'
import { useUserContext } from '../../contexts/user/user.context'

const SignUpLocationScreen = ({ navigation }: SignUpLocationProps) => {
  const [disabled, setDisabled] = useState<boolean>(true)
  const { updateUserProfile, loadingUpdateUser } = useUserContext()

  useEffect(() => {
    (async () => {
      const permission = await PermissionHandler.requestLocationPermission()
      setDisabled(permission ? false : true)
    })()
  })

  const handleUserLocation = async () => {
    const location = await Location.getCurrentPositionAsync()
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
  }

  return (
    <>
      <SignUpTemplate
        title="Enable location"
        disabled={disabled}
        onNextPress={handleUserLocation}
        loading={loadingUpdateUser}>
        {disabled && (
          <SignUpLocationError>
            You&apos;ll need to enable your location in order to use Gather
          </SignUpLocationError>
        )}
      </SignUpTemplate>
    </>
  )
}

export default SignUpLocationScreen
