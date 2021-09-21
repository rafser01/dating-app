import React from 'react'
import { useState } from 'react'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpLocationProps } from './SignUpLocation.props'
import { useEffect } from 'react'
import {
  SignUpLocationContainer,
  SignUpLocationError,
  SignUpLocationMapButton,
  SignUpLocationMapContainer,
} from './SignUpLocation.styled'
import { PermissionHandler } from '../../utils/permission-handler'
import { useUserContext } from '../../contexts/user/user.context'

const SignUpLocationScreen = ({ navigation, route }: SignUpLocationProps) => {
  const { from } = route.params
  const [isLocationEnabled, setIsLocationEnabled] = useState<boolean>(false)
  const {
    updateUserLocation,
    loadingUpdateUser,
    location,
    getUserLocation,
    updateUserProfile,
    userLocation,
  } = useUserContext()

  useEffect(() => {
    if (location) {
      (async () => {
        getUserLocation({
          lat: location.coords.latitude.toString(),
          lng: location.coords.longitude.toString(),
        })
      })()
    }
  }, [location])

  useEffect(() => {
    if (from === 'settings') {
      (async () => {
        const permission = await PermissionHandler.requestLocationPermission()
        setIsLocationEnabled(permission)
      })()
    }
  }, [from])

  const handleUserLocation = async () => {
    const permission = await PermissionHandler.requestLocationPermission()
    setIsLocationEnabled(permission)
    if (permission) {
      updateUserLocation()
    }
  }

  const nextStep = async () => {
    if (isLocationEnabled && userLocation && location) {
      await updateUserProfile({
        longitude: location?.coords.longitude.toString(),
        latitude: location?.coords.latitude.toString(),
        location: userLocation,
      })
      if (from === 'auth') {
        navigation.navigate('SIGN_UP_GENDER_SCREEN')
      }
      if (from === 'settings') {
        setIsLocationEnabled(false)
        navigation.goBack()
      }
    }
  }

  return (
    <>
      <SignUpTemplate
        title={from === 'auth' ? 'Enable location' : 'Location'}
        disabled={!location || !userLocation}
        onNextPress={nextStep}
        loading={loadingUpdateUser}>
        <SignUpLocationContainer>
          {!isLocationEnabled && (
            <SignUpLocationError>
              You&apos;ll need to enable your location in order to use Gather
            </SignUpLocationError>
          )}
          {userLocation && (
            <SignUpLocationError style={{ marginTop: 15 }}>
              Current Location: {userLocation}
            </SignUpLocationError>
          )}
          {from === 'settings' && (
            <SignUpLocationMapContainer>
              <SignUpLocationMapButton onPress={handleUserLocation}>
                Update my location
              </SignUpLocationMapButton>
            </SignUpLocationMapContainer>
          )}
          {from === 'auth' && (!userLocation || !location) && (
            <SignUpLocationMapContainer>
              <SignUpLocationMapButton onPress={handleUserLocation}>
                Enable my location
              </SignUpLocationMapButton>
            </SignUpLocationMapContainer>
          )}
        </SignUpLocationContainer>
      </SignUpTemplate>
    </>
  )
}

export default SignUpLocationScreen
