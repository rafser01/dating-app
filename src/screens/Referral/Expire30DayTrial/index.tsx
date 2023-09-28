import React, { useEffect } from 'react'
import { Box } from '../../../components/Box'
import { ImageBackground, StyleSheet } from 'react-native'
import Expire_30_day_trail from '../../../assets/images/Expire_30_day_trail.png'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants'
import { RestyleText } from '../../../components/ReStyleText'
import { translate } from '../../../i18n'
import { ReStyleButtonContainer } from '../../../components/ButtonContainer/ButtonContainer'
import { typography } from '../../../theme'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { TReferNavigation } from '../../../navigation/Referral.navigation'
import { useMutation } from 'react-query'
import { TUserUpdateRequest } from '../../../fetchers/users.types'
import { updateUserProfile } from '../../../fetchers/users'
import { useDispatch } from 'react-redux'
import { AppDispatch, RootState, getUserThunk } from '../../../store'
import { setSubscriptionVisibility } from '../../../store/common'
import { ampli } from '../../../ampli'
import { useSelector } from 'react-redux'

type Props = {
  navigation: NativeStackNavigationProp<TReferNavigation>
}
export const Expire30DayTrial: React.FC<Props> = ({ navigation }) => {
  const dispatch = useDispatch<AppDispatch>()
  const { user } = useSelector((state: RootState) => state.auth)
  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: () => {
        dispatch(getUserThunk())
      },
    }
  )
  useEffect(() => {
    mutateUpdateUserProfile({
      has_seen_referral_premium1_expired: true,
    })
    ampli.expired30DaysPopUpSeen({
      phone: user?.mobile_number,
    })
  }, [])
  return (
    <Box backgroundColor="black">
      <ImageBackground
        style={{ width: SCREEN_WIDTH, height: SCREEN_HEIGHT }}
        source={Expire_30_day_trail}>
        <Box style={styles.container}>
          <ReStyleButtonContainer
            onPress={() => {
              navigation.goBack()
              setTimeout(() => {
                dispatch(setSubscriptionVisibility(true))
              }, 500)
            }}
            backgroundColor="white"
            marginHorizontal={'xxxl'}
            paddingHorizontal={'xxl'}
            style={styles.helpButtonContainer}>
            <RestyleText fontSize={22}>
              {translate('refer.upgrade_now')}
            </RestyleText>
          </ReStyleButtonContainer>
          <ReStyleButtonContainer
            style={styles.laterButtonContainer}
            onPress={() => navigation.goBack()}>
            <RestyleText
              fontFamily={typography.nats}
              color="white"
              fontSize={24}>
              {translate('refer.maybe_later')}
            </RestyleText>
          </ReStyleButtonContainer>
        </Box>
      </ImageBackground>
    </Box>
  )
}

const styles = StyleSheet.create({
  container: { marginTop: SCREEN_HEIGHT * 0.78, paddingHorizontal: 25 },
  helpButtonContainer: {
    borderRadius: 25,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
  },
  laterButtonContainer: {
    borderRadius: 25,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
})
