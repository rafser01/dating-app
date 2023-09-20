import React, { useEffect } from 'react'
import { Box } from '../../../components/Box'
import { ImageBackground, Platform, StyleSheet } from 'react-native'
import Share from 'react-native-share'
import HelpYourFriendsFullScreenUri from '../../../assets/images/HelpYourFriendsFullScreen.png'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants'
import { RestyleText } from '../../../components/ReStyleText'
import { translate } from '../../../i18n'
import { dynamicCSS } from '../../../utils/styleUtils'
import { ReStyleButtonContainer } from '../../../components/ButtonContainer/ButtonContainer'
import { typography } from '../../../theme'
import { NativeStackNavigationProp } from '@react-navigation/native-stack/lib/typescript/src/types'
import { TReferNavigation } from '../../../navigation/Referral.navigation'

import {
  AppDispatch,
  RootState,
  updateReferralShareScreenSeen,
} from '../../../store'
import { useDispatch } from 'react-redux'

import { useSelector } from 'react-redux'
import { ampli } from '../../../ampli'
import { useMutation } from 'react-query'
import { TUserHistoryRequest } from '../../../fetchers/users.types'
import { createUserEvents } from '../../../fetchers/users'
import { captureException } from '../../../utils/sentry'

type Props = {
  navigation: NativeStackNavigationProp<TReferNavigation>
}
export const ShareWithFriends: React.FC<Props> = ({ navigation }) => {
  const { user } = useSelector((state: RootState) => state.auth)
  const dispatch = useDispatch<AppDispatch>()
  const { mutate: mutateUserProfileShown } = useMutation(
    (body: TUserHistoryRequest) => createUserEvents(body),
    {
      onError: (e) => {
        captureException(e as Error, '', '')
      },
    }
  )
  const share = async () => {
    Share.open({
      subject: translate('refer.getOneFreeMonthOfGather'),
      message:
        Platform.OS == 'android'
          ? `${translate('refer.wantToDate')} \n ${
              user?.referral_link_premium1
            }`
          : translate('refer.wantToDate'),
      title: translate('refer.wantToDate'),
      url: user?.referral_link_premium1 || '',
    })
      .then((res) => {
        // call user events
        mutateUserProfileShown({
          event: 'referral_link_shared',
          channel: res.message,
          platform: Platform.OS == 'android' ? 'android' : 'ios',
        })
        ampli.shareReferral({
          campaign: 'chicago_dc',
          type: 'one_month_trial',
          channel: res.message,
          referrerPhone: user?.mobile_number,
        })
      })
      .catch((e) => {
        ampli.shareReferral({
          error: JSON.stringify(e),
          campaign: 'chicago_dc',
          type: 'one_month_trial',
          referrerPhone: user?.mobile_number,
        })
      })
  }

  useEffect(() => {
    dispatch(updateReferralShareScreenSeen())
  }, [])
  return (
    <Box backgroundColor="black">
      <ImageBackground
        style={{ width: SCREEN_WIDTH, height: SCREEN_HEIGHT }}
        source={HelpYourFriendsFullScreenUri}>
        <Box style={styles.container}>
          <Box justifyContent="center" alignItems="center">
            <RestyleText
              fontFamily={typography.nats}
              fontSize={22}
              color="white">
              {translate('refer.doYouHaveFriendsIn', {
                places: 'DC or Chicago',
              })}
            </RestyleText>
          </Box>
          <Box style={dynamicCSS('marginTop', 5)}>
            <RestyleText
              fontWeight="500"
              letterSpacing={0.8}
              fontSize={18}
              textAlign="justify"
              color="white">
              {translate('refer.giveThemOneMonthSubscription')}
            </RestyleText>
          </Box>
          <ReStyleButtonContainer
            onPress={share}
            backgroundColor="white"
            marginHorizontal={'xxxl'}
            paddingHorizontal={'xl'}
            style={styles.helpButtonContainer}>
            <RestyleText fontSize={22}>
              {translate('refer.helpMyFriends')}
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
  container: { marginTop: SCREEN_HEIGHT * 0.51, paddingHorizontal: 25 },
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
