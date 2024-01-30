import { useEffect } from 'react'
import { useMutation } from 'react-query'
import { useDispatch } from 'react-redux'
import { getLocationName } from '../../fetchers/locations'
import {
  TGetUserLocationRequest,
  TGetUserLocationResponse,
} from '../../fetchers/locations.types'
import { updateUserProfile } from '../../fetchers/users'
import { TUser, TUserUpdateRequest } from '../../fetchers/users.types'
import { AppDispatch, setUser } from '../../store'
import { PermissionHandler } from '../../utils/permission-handler'
import * as Location from 'expo-location'
import { Platform } from 'react-native'

let isUnmounted = false
export const useLocations = () => {
  // const [isUpdated, setUpdated] = useState<boolean>(false)
  const dispatch = useDispatch<AppDispatch>()
  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: (response: TUser) => {
        dispatch(setUser(response))
        // setUpdated(true)
      },
    }
  )
  const { mutate: mutateGetLocationName } = useMutation(
    (location: TGetUserLocationRequest) => getLocationName(location),
    {
      onSuccess: async (
        response: TGetUserLocationResponse | undefined,
        variables: TGetUserLocationRequest
      ) => {
        if (response) {
          mutateUpdateUserProfile({
            location: response.name,
            latitude: variables.lat,
            longitude: variables.lng,
          })
        }
      },
    }
  )
  useEffect(() => {
    isUnmounted = false
    // if (!isUpdated) {
    if (Platform.OS == 'android') {
      setTimeout(() => {
        updateLocations()
      }, 1000)
    } else {
      updateLocations()
    }

    // }
    return () => {
      isUnmounted = true
    }
  }, [])
  const updateLocations = async () => {
    if (isUnmounted) return
    if (await PermissionHandler.requestLocationPermission()) {
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      })
      if (isUnmounted) return
      mutateGetLocationName({
        lat: location.coords.latitude.toString(),
        lng: location.coords.longitude.toString(),
      })
    }
  }
  return {
    // isUpdated,
  }
}
