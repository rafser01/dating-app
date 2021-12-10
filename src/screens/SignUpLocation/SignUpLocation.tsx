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
  SignUpLocationText,
} from './SignUpLocation.styled'
import { PermissionHandler } from '../../utils/permission-handler'
import { useUserContext } from '../../contexts/user/user.context'
import { ActivityIndicator } from 'react-native'
import { palette } from '../../theme'
import { Country, State, City } from 'country-state-city'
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
    // console.log(Country.getAllCountries());
    // console.log("cities of USA: ", City.getCitiesOfCountry('US'));
    getCityWaitlist()
  }, [])

  const getCityWaitlist = async () => {
    if (userLocation === 'Washington, DC') {
      setIsLocationEnabled(true)
    } else {
      const US_Cities = City.getCitiesOfCountry('US')
      const no_of_cities = US_Cities?.length
      // if(no_of_cities){
      //   for(let i=0; i <= no_of_cities; i++){
      //     if(US_Cities[i]?.name === userLocation){
      //       console.log("user's city is: ", US_Cities[i]?.name)
      //     }else{
      //       console.log("user's city not in USA: ", US_Cities[i]?.name)
      //     }
      //   }
      //   // forEach(US_Cities)
      // }
    }
  }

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
        longitude: location?.coords.longitude.toString(),
        latitude: location?.coords.latitude.toString(),
        location: userLocation,
      })
      if (from === 'auth') {
        setInCompletedSession('SIGN_UP_NOTIFICATION_SCREEN')
        navigation.navigate('SIGN_UP_NOTIFICATION_SCREEN')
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

          {!userLocation && (
            <SignUpLocationText
              style={{
                marginTop: 15,
                alignSelf: 'center',
                alignItems: 'center',
              }}>
              Current Location: {userLocation}
            </SignUpLocationText>
          )}
        </SignUpLocationContainer>
      </SignUpTemplate>
    </>
  )
}

export default SignUpLocationScreen
