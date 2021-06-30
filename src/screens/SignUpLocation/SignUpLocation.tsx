import React from 'react'
import { useState } from 'react'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpLocationProps } from './SignUpLocation.props'
import * as Location from 'expo-location'
import { useEffect } from 'react'
import { LocationObject } from 'expo-location'
import { SignUpLocationError } from './SignUpLocation.styled'
import { PermissionHandler } from '../../utils/permission-handler'

const SignUpLocationScreen = ({ navigation }: SignUpLocationProps) => {
  const [disabled, setDisabled] = useState<boolean>(false)
  const [location, setLocation] = useState<LocationObject | undefined>(
    undefined
  )

  useEffect(() => {
    (async () => {
      const location = await PermissionHandler.requestLocationPermission()
      setDisabled(location ? false : true)
      setLocation(location)
    })()
  }, [])

  useEffect(() => {
    console.log(`location`, location)
  }, [location])

  console.log(`location`, location)

  return (
    <>
      <SignUpTemplate
        title="Enable location"
        disabled={disabled}
        onNextPress={() => navigation.navigate('SIGN_UP_GENDER_SCREEN')}>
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
