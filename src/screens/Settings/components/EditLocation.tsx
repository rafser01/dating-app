import React, { useState } from 'react'
import * as Location from 'expo-location'
import { EditProfileContainer } from '../../../components/EditProfileComponents/EditProfileContainer'
import { translate } from '../../../i18n'
import { EditProfileTextInput } from '../../../components/EditProfileComponents/EditProfileTextInput'
import { AlwaysVisibleLabel } from '../../../components/EditProfileComponents/AlwaysVisibleLabel'
import { Box } from '../../../components/Box'
import { ReStylePressAble } from '../../../components/Pressable/ReStylePressable'
import { RestyleText } from '../../../components/ReStyleText'
import { useSelector } from 'react-redux'
import { AppDispatch, RootState, getUserThunk } from '../../../store'
import { useMutation } from 'react-query'
import { useDispatch } from 'react-redux'
import { PermissionHandler } from '../../../utils/permission-handler'
import { TGetUserLocationRequest } from '../../../fetchers/locations.types'
import { getLocationName } from '../../../fetchers/locations'
import { ActivityIndicator, Alert } from 'react-native'
import { palette } from '../../../theme'

type Props = {
  onBackPress: () => void
}

export const EditLocation: React.FC<Props> = ({ onBackPress }) => {
  const [isLoading, setLoading] = useState<boolean>(false)
  const { user } = useSelector((state: RootState) => state.auth)
  const dispatch = useDispatch<AppDispatch>()
  const { mutate: mutateGetLocationName } = useMutation(
    (body: TGetUserLocationRequest) => getLocationName(body),
    {
      onSuccess: () => {
        dispatch(getUserThunk())
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err : any) => {
        Alert.alert('Error', err?.response?.data?.msg || 'Location Error')
      }
    }
  )
  const handleUserLocation = async () => {
    setLoading(true)
    if (await PermissionHandler.requestLocationPermission()) {
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      })
      await mutateGetLocationName({
        lat: location.coords.latitude.toString(),
        lng: location.coords.longitude.toString(),
      })
    }
    setLoading(false)
  }
  return (
    <EditProfileContainer
      title={translate('settings.location')}
      leftIconAction={() => onBackPress()}>
      <EditProfileTextInput isText={true} inputValue={user?.location || ''} />
      <Box marginTop={'xxl'} paddingHorizontal={'large'}>
        <AlwaysVisibleLabel />
      </Box>
      <ReStylePressAble
        disabled={isLoading}
        onPress={() => {
          handleUserLocation()
        }}
        alignItems="center"
        marginTop={'xxxl'}
        backgroundColor="primary"
        marginHorizontal={'xl'}
        paddingVertical={'small'}
        borderRadius={30}>
        {isLoading ? (
          <ActivityIndicator
            color={palette.white}
            animating={true}
            size={'small'}
          />
        ) : (
          <RestyleText
            fontFamily="Poppins-Regular"
            fontSize={14}
            fontWeight="bold"
            color="white">
            {translate('settings.updateMyLocation')}
          </RestyleText>
        )}
      </ReStylePressAble>
    </EditProfileContainer>
  )
}
