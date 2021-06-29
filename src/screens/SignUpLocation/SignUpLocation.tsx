import React from 'react'
import { useState } from 'react'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpLocationProps } from './SignUpLocation.props'
import * as Location from 'expo-location'
import { useEffect } from 'react'
import { LocationObject } from 'expo-location'
import { SignUpLocationError } from '../../templates/SignUpTemplate/SignUpTemplate.styled'

const SignUpLocationScreen = ({ navigation }: SignUpLocationProps) => {
  const [disabled, setDisabled] = useState<boolean>(false)
  const [location, setLocation] = useState<LocationObject | null>(null)

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync()
      if (status !== 'granted') {
        setDisabled(true)
        return
      }
      const location: LocationObject = await Location.getCurrentPositionAsync(
        {}
      )
      setDisabled(false)
      setLocation(location)
    })()
  }, [])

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
