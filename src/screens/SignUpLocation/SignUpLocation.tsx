import React, { useEffect } from 'react'
import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from 'react-query'
import * as Location from 'expo-location'
import * as Amplitude from 'expo-analytics-amplitude'

import useOnceCall from '../../hooks/use-one-call/use-one-call'
import { updateUserProfile, getMe } from '../../fetchers/users'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'
import { getLocationName } from '../../fetchers/locations'
import {
  TGetUserLocationRequest,
  TGetUserLocationResponse,
} from '../../fetchers/locations.types'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpLocationProps } from './SignUpLocation.props'
import {
  SignUpLocationContainer,
  SignUpLocationError,
  SignUpLocationMapButton,
  SignUpLocationMapContainer,
  SignUpLocationText,
} from './SignUpLocation.styled'
import { PermissionHandler } from '../../utils/permission-handler'
import { ActivityIndicator } from 'react-native'
import { palette } from '../../theme'
import messageHandler from '../../utils/message-handler'
import { AMPLITUDE_ENABLE_LOCATION } from '../../constants/amplitude'
import { calculateMilesAwayToDC } from '../../utils/miles-to-dc'

const SignUpLocationScreen = ({ navigation, route }: SignUpLocationProps) => {
  const queryClient = useQueryClient()
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [location, setLocation] = useState<any | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [enabledLocation, setEnabledLocation] = useState<boolean>(false)
  const [isWithin25MilesDC, setIsWithin25MilesDC] = useState<boolean>(false)

  const from = route.params ? route.params.from : 'auth'

  const { data: user, isLoading: loadingUser } = useQuery<TUser, Error>(
    ['Me'],
    () => getMe()
  )

  useEffect(() => {
    if (user) {
      const milesAway = calculateMilesAwayToDC(user)
      const isWithin25MilesToDC = milesAway && milesAway <= 25
      console.log({ isWithin25MilesToDC })
      isWithin25MilesToDC && setIsWithin25MilesDC(isWithin25MilesToDC)
    }
  }, [user])

  const {
    mutate: mutateUpdateUserProfile,
    isLoading: loadingUpdateUserProfile,
  } = useMutation((body: TUserUpdateRequest) => updateUserProfile(body), {
    onSuccess: () => {
      queryClient.invalidateQueries(['Me'])
      queryClient.invalidateQueries(['UserRecommendations'])
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (err: any) => {
      messageHandler.danger(JSON.stringify(err.response.data), false)
    },
  })

  const { mutate: mutateGetLocationName } = useMutation(
    (location: TGetUserLocationRequest) => getLocationName(location),
    {
      onSuccess: async (
        response: TGetUserLocationResponse | undefined,
        variables: TGetUserLocationRequest
      ) => {
        if (response) {
          setLocation({
            location: response.name,
            latitude: variables.lat,
            longitude: variables.lng,
          })
          await mutateUpdateUserProfile({
            location: response.name,
            latitude: variables.lat,
            longitude: variables.lng,
          })
          setEnabledLocation(true)
          Amplitude.setUserPropertiesAsync({ location: response.name })
          Amplitude.setUserPropertiesAsync({
            isWithin25MilesDC: isWithin25MilesDC,
          })
          console.log({ isWithin25MilesDC })
        }
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        messageHandler.danger(JSON.stringify(err.response.data), false)
      },
    }
  )

  useOnceCall(async () => {
    if (user?.location) {
      setLocation({
        location: user?.location,
        latitude: user?.latitude,
        longitude: user?.longitude,
      })
      setEnabledLocation(true)
    }
  }, !!user)

  const handleUserLocation = async () => {
    setLoading(true)
    if (
      enabledLocation ||
      (await PermissionHandler.requestLocationPermission())
    ) {
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      })
      await mutateGetLocationName({
        lat: location.coords.latitude.toString(),
        lng: location.coords.longitude.toString(),
      })
    }
    setLoading(false)
    Amplitude.logEventAsync(AMPLITUDE_ENABLE_LOCATION)
  }

  const nextStep = async () => {
    await mutateUpdateUserProfile({
      pending_signup_step: 'SIGN_UP_NOTIFICATION_SCREEN',
    })
    if (from === 'auth') {
      navigation.navigate('SIGN_UP_NOTIFICATION_SCREEN')
    }
    if (from === 'settings') {
      navigation.goBack()
    }
  }

  return (
    <>
      <SignUpTemplate
        title={from === 'auth' ? 'Enable location' : 'Location'}
        disabled={!enabledLocation || !location}
        onNextPress={nextStep}
        loading={loadingUser || loadingUpdateUserProfile}>
        <SignUpLocationContainer>
          {(!enabledLocation || from === 'auth') && (
            <SignUpLocationError>
              You&apos;ll need to enable your location in order to use Gather
            </SignUpLocationError>
          )}

          <SignUpLocationMapContainer>
            <SignUpLocationMapButton
              onPress={handleUserLocation}
              disabled={loading}>
              {loading ? (
                <ActivityIndicator color={palette.background} />
              ) : (
                `${
                  enabledLocation && location ? 'Update' : 'Enable'
                } my location`
              )}
            </SignUpLocationMapButton>
          </SignUpLocationMapContainer>

          {enabledLocation && location && (
            <SignUpLocationText
              style={{
                marginTop: 15,
                alignSelf: 'center',
                alignItems: 'center',
              }}>
              Current Location: {location.location}
            </SignUpLocationText>
          )}
        </SignUpLocationContainer>
      </SignUpTemplate>
    </>
  )
}

export default SignUpLocationScreen
