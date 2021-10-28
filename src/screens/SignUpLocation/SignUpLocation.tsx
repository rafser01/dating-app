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
import { ActivityIndicator } from 'react-native'
import { palette } from '../../theme'
import { useAuthContext } from '../../contexts/auth'

const SignUpLocationScreen = ({ navigation, route }: SignUpLocationProps) => {
  const from = route.params ? route.params.from : 'auth'
  const [loading, setLoading] = useState<boolean>(false)
  const { setInCompletedSession } = useAuthContext()
  const [settingsLocation, setSettingsLocation] = useState<boolean>(false)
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
      getUserLocation({
        lat: location.coords.latitude.toString(),
        lng: location.coords.longitude.toString(),
      })
      setLoading(false)
    }
  }, [location])

  useEffect(() => {
    if (from === 'settings') {
      setSettingsLocation(true)
      ;(async () => {
        const permission = await PermissionHandler.requestLocationPermission()
        setIsLocationEnabled(permission)
      })()
    }
  }, [from])

  const handleUserLocation = async () => {
    setLoading(true)
    if (from === 'settings') {
      setSettingsLocation(false)
    }
    const permission = await PermissionHandler.requestLocationPermission()
    setIsLocationEnabled(permission)
    if (permission) {
      updateUserLocation()
    }
  }

  const nextStep = async () => {
    if (isLocationEnabled && userLocation && location) {
      await updateUserProfile({
        pending_signup_step: 'SIGN_UP_GENDER_SCREEN',
        longitude: location?.coords.longitude.toString(),
        latitude: location?.coords.latitude.toString(),
        location: userLocation,
      })
      if (from === 'auth') {
        setInCompletedSession('SIGN_UP_GENDER_SCREEN')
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
        disabled={
          settingsLocation || !location || !userLocation || userLocation === ''
        }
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
                {loading ? (
                  <ActivityIndicator color={palette.background} />
                ) : (
                  'Update my location'
                )}
              </SignUpLocationMapButton>
            </SignUpLocationMapContainer>
          )}
          {from === 'auth' && (!userLocation || !location) && (
            <SignUpLocationMapContainer>
              <SignUpLocationMapButton onPress={handleUserLocation}>
                {loading ? (
                  <ActivityIndicator color={palette.background} />
                ) : (
                  'Enable my location'
                )}
              </SignUpLocationMapButton>
            </SignUpLocationMapContainer>
          )}
        </SignUpLocationContainer>
      </SignUpTemplate>
    </>
  )
}

export default SignUpLocationScreen
