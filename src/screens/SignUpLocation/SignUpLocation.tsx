import React, { useEffect } from 'react'
import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from 'react-query'
import * as Location from 'expo-location'

// import useOnceCall from '../../hooks/use-one-call/use-one-call'
import { updateUserProfile, getMe } from '../../fetchers/users'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'
import { getLocationName } from '../../fetchers/locations'
import {
  TGetUserLocationRequest,
  TGetUserLocationResponse,
} from '../../fetchers/locations.types'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpLocationProps } from './SignUpLocation.props'
import { PermissionHandler } from '../../utils/permission-handler'
import {
  ActivityIndicator,
  Alert,
  Linking,
  Platform,
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
} from 'react-native'
import { palette, typography } from '../../theme'
import { calculateMilesAwayToDC } from '../../utils/miles-to-dc'
import { IS_IOS } from '../../constants/breakpoint'
import { testAutomationIds } from '../../constants/testConfig'
import { translate } from '../../i18n'
import { ampli } from '../../ampli'
import { useDispatch } from 'react-redux'
import { AppDispatch, setUser } from '../../store'
import ProgressBar from '../../components/ProgressBar'
// import { onboardingProgress } from '../../service/helper'
import { addAuthBreadCrumbs } from '../../utils/sentry'
import { RestyleText } from '../../components/ReStyleText'
import { Box } from '../../components/Box'
import { dynamicCSS } from '../../utils/styleUtils'
import { MORE_INFO } from '../../components/ProgressBar/ProgressBar.type'
import useGoBack from '../../hooks/use-goBack'

const SignUpLocationScreen = ({ navigation, route }: SignUpLocationProps) => {
  const queryClient = useQueryClient()
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [location, setLocation] = useState<any | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [enabledLocation, setEnabledLocation] = useState<boolean>(false)
  const [isWithin25MilesDC, setIsWithin25MilesDC] = useState<boolean>(false)
  // const [progress, setProgress] = useState(
  //   onboardingProgress('SIGN_UP_LOCATION_SCREEN', false)
  // )
  const goBack = useGoBack();
  const dispatch = useDispatch<AppDispatch>()
  const from = route.params ? route.params.from : 'auth'
  const { data: user, isLoading: loadingUser } = useQuery<TUser, Error>({
    queryKey: ['Me'],
    queryFn: () => getMe(),
  })

  useEffect(() => {
    if (user) {
      const milesAway = calculateMilesAwayToDC(user)
      const isWithin25MilesToDC = milesAway && milesAway <= 25
      isWithin25MilesToDC && setIsWithin25MilesDC(isWithin25MilesToDC)
      ampli.identify(undefined, {
        metro: user?.metro?.name,
        isWithin25MilesDC: isWithin25MilesDC,
      })
    }
  }, [user])

  const {
    mutate: mutateUpdateUserProfile,
    isLoading: loadingUpdateUserProfile,
  } = useMutation((body: TUserUpdateRequest) => updateUserProfile(body), {
    onSuccess: (response: TUser) => {
      dispatch(setUser(response))
      queryClient.invalidateQueries({ queryKey: ['Me'] })
      queryClient.invalidateQueries({ queryKey: ['UserRecommendations'] })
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
          setLoading(false)
          ampli.clickEnableMyLocation({ location: response?.name })
        }
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err : any) => {
        Alert.alert('Error', err?.response?.data?.msg || 'Location Error')
        setEnabledLocation(true)
        setLoading(false)
      },
    }
  )

  const openAppSettings = () => {
    if (Platform.OS === 'ios') {
      Linking.openURL('app-settings:')
    } else {
      // TODO: for android use following code
      // IntentLauncher.startActivityAsync(IntentLauncher.ACTION_APPLICATION_DETAILS_SETTINGS, {
      //   data: 'package:' + Constants.manifest.android.package,
      // });
    }
  }

  const handleUserLocation = async () => {
    const status = await PermissionHandler.requestLocationPermission()
    if (!status) {
      openAppSettings()
      addAuthBreadCrumbs(
        'SIGN_UP_LOCATION_SCREEN',
        'click',
        'Enable Location -> denied'
      )
      return
    }
    setLoading(true)
    if (status) {
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
        
      })
      addAuthBreadCrumbs(
        'SIGN_UP_LOCATION_SCREEN',
        'click',
        'Enable Location',
        {
          lat: location.coords.latitude.toString(),
          lng: location.coords.longitude.toString(),
        }
      )
      await mutateGetLocationName({
        lat: location.coords.latitude.toString(),
        lng: location.coords.longitude.toString(),
      })
    }
    ampli.enableLocation()
  }

  const nextStep = async () => {
    await mutateUpdateUserProfile({
      pending_signup_step: 'SIGN_UP_GENDER_SCREEN',
    })
    if (from === 'auth') {
      addAuthBreadCrumbs('SIGN_UP_LOCATION_SCREEN', 'click', 'NEXT')
      navigation.navigate('SIGN_UP_GENDER_SCREEN')
    }
    if (from === 'settings') {
      goBack()
    }
  }

  // useEffect(() => {
  //   setProgress(onboardingProgress('SIGN_UP_LOCATION_SCREEN', !location))
  // }, [location])

  const progressStyle: StyleProp<ViewStyle> = IS_IOS ? { height: 20 } : {}
  return (
    <>
      <SignUpTemplate
        title={
          from === 'auth'
            ? translate('signupLocation.whereDoYouLive')
            : 'Location'
        }
        disabled={!enabledLocation || !location}
        onNextPress={from == 'settings' ? null : nextStep}
        closeIcon={false}
        loading={loadingUser || loadingUpdateUserProfile}>
        <Box style={dynamicCSS('marginTop', 21)}>
          {(!enabledLocation || from === 'auth') && (
            <RestyleText
              fontFamily={typography['poppins-medium']}
              fontSize={16}
              color="grey8">
              {translate('signupLocation.youWillNeedToEnableLocation')}
            </RestyleText>
          )}

          <Box style={dynamicCSS('marginTop', '18%')}>
            <TouchableOpacity
              style={styles.button}
              onPress={handleUserLocation}
              testID={testAutomationIds.testLocationButton}
              disabled={loading}>
              {loading ? (
                <ActivityIndicator
                  style={progressStyle}
                  color={palette.background}
                  size={'small'}
                />
              ) : (
                <RestyleText
                  fontFamily={typography['poppins-medium']}
                  color="white">
                  {`${
                    enabledLocation && location ? 'Update' : 'Enable'
                  } my location`}
                </RestyleText>
              )}
            </TouchableOpacity>
          </Box>
          <Box marginTop={'large'} marginLeft={'five'}>
            {enabledLocation && location && (
              <RestyleText
                fontFamily={typography['poppins-medium']}
                fontSize={16}
                color="grey8"
                testID={testAutomationIds.testLocationName}>
                {translate('signupLocation.currentLocation', {
                  location: location.location,
                })}
              </RestyleText>
            )}
          </Box>
        </Box>
      </SignUpTemplate>
      <ProgressBar step={MORE_INFO.LOCATION} type="MORE_DETAILS" />
    </>
  )
}

export default SignUpLocationScreen

const styles = StyleSheet.create({
  button: {
    backgroundColor: palette.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: 30,
    width: '55%',
  },
})
