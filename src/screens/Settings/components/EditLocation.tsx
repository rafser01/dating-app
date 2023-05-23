import React, { useState } from "react";
import * as Location from 'expo-location'
import { EditProfileContainer } from "../../../components/EditProfileComponents/EditProfileContainer";
import { translate } from "../../../i18n";
import { EditProfileTextInput } from "../../../components/EditProfileComponents/EditProfileTextInput";
import { AlwaysVisibleLabel } from "../../../components/EditProfileComponents/AlwaysVisibleLabel";
import { Box } from "../../../components/Box";
import { ReStylePressAble } from "../../../components/Pressable/ReStylePressable";
import { RestyleText } from "../../../components/ReStyleText";
import { useSelector } from "react-redux";
import { AppDispatch, RootState, getUserThunk } from "../../../store";
import { useMutation } from "react-query";
import { updateUserProfile } from "../../../fetchers/users";
import { TUserUpdateRequest } from "../../../fetchers/users.types";
import { useDispatch } from "react-redux";
import { PermissionHandler } from "../../../utils/permission-handler";
import { TGetUserLocationRequest } from "../../../fetchers/locations.types";
import { getLocationName } from "../../../fetchers/locations";
import { TouchableOpacity } from "react-native-gesture-handler";


type Props = {
    onBackPress: () => void
}

export const EditLocation: React.FC<Props> = ({onBackPress}) => {
    const [isLoading, setLoading] = useState<boolean>(false)
    const {user} = useSelector((state: RootState) => state.auth)
    const dispatch = useDispatch<AppDispatch>()
    const { mutate: mutateGetLocationName } = useMutation(
        (body: TGetUserLocationRequest) => getLocationName(body),
        {
          onSuccess: () => {
            dispatch(getUserThunk())
          },
        }
      )
      const handleUserLocation = async () => {
        setLoading(true)
        if (
          (await PermissionHandler.requestLocationPermission())
        ) {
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
        <EditProfileContainer title={translate('settings.location')} leftIconAction={() => onBackPress()}>
            <EditProfileTextInput isText={true} inputValue={user?.location || ''} />
            <Box marginTop={'xxl'} paddingHorizontal={'large'}>
            <AlwaysVisibleLabel />
            </Box>
            <TouchableOpacity disabled>

            </TouchableOpacity>
            <ReStylePressAble disabled={isLoading} onPress={handleUserLocation} alignItems="center" marginTop={'xxxl'} backgroundColor="primary" marginHorizontal={'xl'} paddingVertical={'small'} borderRadius={30}>
                <RestyleText fontFamily="Poppins-Regular" fontSize={14} fontWeight="bold" color="white">{translate('settings.updateMyLocation')}</RestyleText>
            </ReStylePressAble>
        </EditProfileContainer>
    )
}